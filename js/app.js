/* ---------- Config ---------- */

// Initial priority seed from the diagnostic: higher = shown more often until
// live accuracy data takes over. Chemistry and Earth & Space were the weak spots.
const SUBCATEGORY_SEED = {
  'Quadratics & Factoring': 1,
  'Linear Equations & Slope': 1,
  'Inequalities': 1,
  'Composite Geometry & Measurement': 1,
  'Multi-Step Word Problems': 1,
  'Physics': 1,
  'Chemistry': 3,
  'Life Science': 1,
  'Earth & Space Science': 2.5,
  'Scientific Reasoning & Data': 1
};

const SUBCATEGORY_SHORT = {
  'Quadratics & Factoring': 'Quadratics',
  'Linear Equations & Slope': 'Linear Eq',
  'Inequalities': 'Inequalities',
  'Composite Geometry & Measurement': 'Geometry',
  'Multi-Step Word Problems': 'Word Problems',
  'Physics': 'Physics',
  'Chemistry': 'Chemistry',
  'Life Science': 'Life Science',
  'Earth & Space Science': 'Earth & Space',
  'Scientific Reasoning & Data': 'Data & Reasoning'
};

const TOPIC_ORDER = ['Math', 'Science'];
const SUBCATEGORY_ORDER = Object.keys(SUBCATEGORY_SEED);
const RECENT_QUEUE_MAX = 8;
const STORAGE_KEY = 'gedPrepState_v1';

const ALL_QUESTIONS = [
  ...(typeof MATH_QUESTIONS !== 'undefined' ? MATH_QUESTIONS : []),
  ...(typeof SCIENCE_WEAK_QUESTIONS !== 'undefined' ? SCIENCE_WEAK_QUESTIONS : []),
  ...(typeof SCIENCE_STRONG_QUESTIONS !== 'undefined' ? SCIENCE_STRONG_QUESTIONS : [])
];

const QUESTIONS_BY_ID = Object.fromEntries(ALL_QUESTIONS.map((q) => [q.id, q]));

/* ---------- State ---------- */

function defaultState() {
  return {
    answers: {},        // id -> { attempts, correct, history: [bool...], lastSeen }
    recentQueue: [],     // last N question ids shown, any subcategory
    totalAnswered: 0,
    totalCorrect: 0,
    sessionAnswered: 0,
    sessionCorrect: 0
  };
}

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    return Object.assign(defaultState(), parsed);
  } catch (e) {
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

/* ---------- Stats ---------- */

function computeSubcategoryStats() {
  const stats = {};
  for (const sub of SUBCATEGORY_ORDER) {
    stats[sub] = { attempted: 0, correct: 0, total: 0 };
  }
  for (const q of ALL_QUESTIONS) {
    if (!stats[q.subcategory]) continue;
    stats[q.subcategory].total += 1;
    const rec = state.answers[q.id];
    if (rec && rec.attempts > 0) {
      stats[q.subcategory].attempted += 1;
      stats[q.subcategory].correct += rec.history[rec.history.length - 1] ? 1 : 0;
    }
  }
  // accuracy uses full answer history per question (not just last), more stable
  for (const sub of SUBCATEGORY_ORDER) {
    let attempts = 0, correct = 0;
    for (const q of ALL_QUESTIONS.filter((q) => q.subcategory === sub)) {
      const rec = state.answers[q.id];
      if (rec) {
        attempts += rec.attempts;
        correct += rec.correct;
      }
    }
    stats[sub].accuracy = attempts > 0 ? correct / attempts : null;
    stats[sub].attemptsCount = attempts;
  }
  return stats;
}

function tagForStats(s) {
  if (s.attempted < 3) return { label: 'New', cls: 'tag-new' };
  if (s.accuracy >= 0.8) return { label: 'Strong', cls: 'tag-strong' };
  if (s.accuracy < 0.7) return { label: 'Review', cls: 'tag-review' };
  return { label: 'Practice', cls: 'tag-review' };
}

function barClass(s) {
  if (s.attempted < 3) return 'bar-new';
  if (s.accuracy >= 0.8) return 'bar-strong';
  if (s.accuracy < 0.7) return 'bar-review';
  return 'bar-review';
}

function overallAccuracy() {
  if (state.totalAnswered === 0) return null;
  return state.totalCorrect / state.totalAnswered;
}

/* ---------- Adaptive selection ---------- */

function subcategoryWeight(sub, stats) {
  const seed = SUBCATEGORY_SEED[sub] || 1;
  const s = stats[sub];
  // Neutral assumption until we have data, so the seed (diagnostic) dominates early.
  const accuracy = s.attempted >= 3 ? s.accuracy : 0.75;
  const accuracyFactor = 1 + (1 - accuracy) * 1.5;
  return seed * accuracyFactor;
}

function questionWeight(q) {
  let w = 1;
  const rec = state.answers[q.id];
  if (!rec || rec.attempts === 0) {
    w *= 1.6; // encourage full coverage
  } else {
    const last = rec.history[rec.history.length - 1];
    const last2Correct = rec.history.length >= 2 &&
      rec.history[rec.history.length - 1] && rec.history[rec.history.length - 2];
    if (!last) w *= 2.5;        // got it wrong last time, resurface soon
    else if (last2Correct) w *= 0.25; // looks mastered, deprioritize
  }
  const queueIdx = state.recentQueue.indexOf(q.id);
  if (queueIdx !== -1) {
    // heavily suppress anything shown in the last few questions
    w *= 0.05 + 0.1 * (queueIdx / RECENT_QUEUE_MAX);
  }
  return w;
}

function weightedPick(items, weightFn) {
  const weights = items.map(weightFn);
  const total = weights.reduce((a, b) => a + b, 0);
  if (total <= 0) return items[Math.floor(Math.random() * items.length)];
  let r = Math.random() * total;
  for (let i = 0; i < items.length; i++) {
    r -= weights[i];
    if (r <= 0) return items[i];
  }
  return items[items.length - 1];
}

function pickNextQuestion(filter) {
  let pool = ALL_QUESTIONS;
  if (filter && filter !== 'all') {
    if (filter === 'Math' || filter === 'Science') {
      pool = pool.filter((q) => q.topic === filter);
    } else {
      pool = pool.filter((q) => q.subcategory === filter);
    }
  }
  if (pool.length === 0) return null;

  if (!filter || filter === 'all') {
    const stats = computeSubcategoryStats();
    const subs = [...new Set(pool.map((q) => q.subcategory))];
    const chosenSub = weightedPick(subs, (s) => subcategoryWeight(s, stats));
    pool = pool.filter((q) => q.subcategory === chosenSub);
  }
  return weightedPick(pool, questionWeight);
}

/* ---------- App state (UI) ---------- */

const ui = {
  screen: 'home',      // 'home' | 'practice'
  filter: 'all',        // 'all' | 'Math' | 'Science' | subcategory name
  currentQuestion: null,
  choiceOrder: null,    // display position -> original choice index (shuffled per question)
  selectedIndex: null,  // original choice index the user picked
  revealed: false
};

function shuffledIndices(n) {
  const arr = Array.from({ length: n }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/* ---------- Rendering ---------- */

const appEl = document.getElementById('app');

function render() {
  appEl.innerHTML = `
    <div class="top-bar">
      <h1>${ui.screen === 'home' ? 'GED Prep' : 'Practice'}</h1>
      ${ui.screen === 'practice' ? `<button class="icon-btn" id="btn-end">Done</button>` : ''}
    </div>
    <main id="main"></main>
    <nav class="tab-bar">
      <button class="tab ${ui.screen === 'home' ? 'active' : ''}" id="tab-home">
        <span class="tab-icon">&#8962;</span>Home
      </button>
      <button class="tab ${ui.screen === 'practice' ? 'active' : ''}" id="tab-practice">
        <span class="tab-icon">&#9998;</span>Practice
      </button>
    </nav>
  `;
  const main = document.getElementById('main');
  if (ui.screen === 'home') renderHome(main);
  else renderPractice(main);

  document.getElementById('tab-home').onclick = () => { ui.screen = 'home'; render(); };
  document.getElementById('tab-practice').onclick = () => {
    ui.screen = 'practice';
    if (!ui.currentQuestion) nextQuestion();
    render();
  };
  const endBtn = document.getElementById('btn-end');
  if (endBtn) endBtn.onclick = () => { ui.screen = 'home'; render(); };
}

function renderHome(main) {
  const stats = computeSubcategoryStats();
  const overall = overallAccuracy();
  const overallPct = overall === null ? '--' : Math.round(overall * 100) + '%';
  const overallFrac = state.totalAnswered === 0 ? '' : `(${state.totalCorrect}/${state.totalAnswered})`;

  const subsHtml = SUBCATEGORY_ORDER.map((sub) => {
    const s = stats[sub];
    const tag = tagForStats(s);
    const pct = s.attempted < 3 ? (s.total ? Math.round((s.attempted / s.total) * 100) : 0) : Math.round(s.accuracy * 100);
    const statText = s.attempted < 3
      ? `${s.attempted}/${s.total} seen`
      : `${s.correct}/${s.attempted} &middot; ${pct}%`;
    return `
      <div class="cat-row">
        <div class="cat-head">
          <span class="cat-name">${sub}<span class="tag ${tag.cls}">${tag.label}</span></span>
          <span class="cat-stat">${statText}</span>
        </div>
        <div class="bar-track"><div class="bar-fill ${barClass(s)}" style="width:${pct}%"></div></div>
      </div>`;
  }).join('');

  main.innerHTML = `
    <div class="card">
      <div class="hero-score">${overallPct}</div>
      <p class="hero-sub">${state.totalAnswered === 0
        ? 'No questions answered yet. Start practicing below.'
        : `Overall accuracy ${overallFrac} across everything you've answered.`}</p>
      <button class="btn btn-primary btn-block" id="btn-start-adaptive">Start Practice (Adaptive Mix)</button>
    </div>

    <div class="stat-grid">
      <div class="stat-tile"><div class="num">${state.totalAnswered}</div><div class="lbl">Answered</div></div>
      <div class="stat-tile"><div class="num">${ALL_QUESTIONS.length}</div><div class="lbl">Total Bank</div></div>
      <div class="stat-tile"><div class="num">${currentStreak()}</div><div class="lbl">Correct Streak</div></div>
    </div>

    <div class="section-title">By Topic</div>
    <div class="card">${subsHtml}</div>

    <div class="section-title">Focus on one area</div>
    <div class="filter-chip-row" id="home-chips">
      ${['Math', 'Science', ...SUBCATEGORY_ORDER].map((f) => `<button class="chip" data-filter="${f}">${f === 'Math' || f === 'Science' ? f : SUBCATEGORY_SHORT[f]}</button>`).join('')}
    </div>
  `;

  document.getElementById('btn-start-adaptive').onclick = () => {
    ui.filter = 'all';
    ui.screen = 'practice';
    nextQuestion();
    render();
  };
  document.querySelectorAll('#home-chips .chip').forEach((btn) => {
    btn.onclick = () => {
      ui.filter = btn.dataset.filter;
      ui.screen = 'practice';
      nextQuestion();
      render();
    };
  });
}

function currentStreak() {
  // longest recent run of correct answers, based on recentQueue order (most recent last)
  let streak = 0;
  for (let i = state.recentQueue.length - 1; i >= 0; i--) {
    const rec = state.answers[state.recentQueue[i]];
    if (!rec || rec.history.length === 0) break;
    if (rec.history[rec.history.length - 1]) streak++;
    else break;
  }
  return streak;
}

function nextQuestion() {
  const q = pickNextQuestion(ui.filter);
  ui.currentQuestion = q;
  ui.choiceOrder = q ? shuffledIndices(q.choices.length) : null;
  ui.selectedIndex = null;
  ui.revealed = false;
}

function renderPractice(main) {
  const q = ui.currentQuestion;
  if (!q) {
    main.innerHTML = `<div class="empty-state">No questions in this category yet.</div>`;
    return;
  }
  const letters = ['A', 'B', 'C', 'D'];
  const filterLabel = ui.filter === 'all' ? 'Adaptive Mix' : (SUBCATEGORY_SHORT[ui.filter] || ui.filter);

  main.innerHTML = `
    <div class="filter-chip-row" id="practice-chips">
      ${['all', 'Math', 'Science', ...SUBCATEGORY_ORDER].map((f) => {
        const label = f === 'all' ? 'Adaptive Mix' : (f === 'Math' || f === 'Science' ? f : SUBCATEGORY_SHORT[f]);
        return `<button class="chip ${ui.filter === f ? 'active' : ''}" data-filter="${f}">${label}</button>`;
      }).join('')}
    </div>
    <div class="q-meta">
      <span>${q.subcategory}</span>
      <span class="q-diff">${q.difficulty}</span>
    </div>
    <p class="q-text">${escapeHtml(q.question)}</p>
    <div class="choices" id="choices">
      ${ui.choiceOrder.map((origIdx, pos) => `
        <button class="choice" data-i="${origIdx}">
          <span class="letter">${letters[pos]}</span>
          <span>${escapeHtml(q.choices[origIdx])}</span>
        </button>`).join('')}
    </div>
    <div id="feedback-area"></div>
    <div id="action-area"></div>
    <p class="muted center" style="font-size:13px;margin-top:20px;">Session: ${state.sessionAnswered} answered &middot; ${state.sessionCorrect} correct</p>
  `;

  document.querySelectorAll('#practice-chips .chip').forEach((btn) => {
    btn.onclick = () => {
      ui.filter = btn.dataset.filter;
      nextQuestion();
      render();
    };
  });

  document.querySelectorAll('#choices .choice').forEach((btn) => {
    btn.onclick = () => {
      if (ui.revealed) return;
      const i = parseInt(btn.dataset.i, 10);
      submitAnswer(i);
    };
  });

  if (ui.revealed) renderFeedback(q);
}

function renderFeedback(q) {
  const isCorrect = ui.selectedIndex === q.correctIndex;
  document.querySelectorAll('#choices .choice').forEach((btn) => {
    const origIdx = parseInt(btn.dataset.i, 10);
    btn.classList.add('disabled');
    if (origIdx === q.correctIndex) btn.classList.add('correct');
    else if (origIdx === ui.selectedIndex) btn.classList.add('incorrect');
    else btn.classList.add('dim');
  });

  const feedbackArea = document.getElementById('feedback-area');
  feedbackArea.innerHTML = `
    <div class="feedback ${isCorrect ? 'is-correct' : 'is-incorrect'}">
      <p class="feedback-title ${isCorrect ? 'is-correct' : 'is-incorrect'}">${isCorrect ? 'Correct' : 'Incorrect'}</p>
      <p class="feedback-body">${escapeHtml(q.explanation)}</p>
    </div>
  `;

  const actionArea = document.getElementById('action-area');
  actionArea.innerHTML = `<button class="btn btn-primary btn-block" id="btn-next">Next Question</button>`;
  document.getElementById('btn-next').onclick = () => {
    nextQuestion();
    render();
  };
}

function submitAnswer(index) {
  const q = ui.currentQuestion;
  ui.selectedIndex = index;
  ui.revealed = true;

  const isCorrect = index === q.correctIndex;
  const rec = state.answers[q.id] || { attempts: 0, correct: 0, history: [] };
  rec.attempts += 1;
  if (isCorrect) rec.correct += 1;
  rec.history.push(isCorrect);
  if (rec.history.length > 10) rec.history.shift();
  rec.lastSeen = Date.now();
  state.answers[q.id] = rec;

  state.totalAnswered += 1;
  state.sessionAnswered += 1;
  if (isCorrect) { state.totalCorrect += 1; state.sessionCorrect += 1; }

  state.recentQueue.push(q.id);
  if (state.recentQueue.length > RECENT_QUEUE_MAX) state.recentQueue.shift();

  saveState();
  render();
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/* ---------- Init ---------- */

render();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
