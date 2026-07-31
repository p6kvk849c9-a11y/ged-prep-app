# GED Prep

**Purpose:** a private GED math & science practice app, installed to the iPhone
home screen as a web app (PWA). 102 practice questions, weighted toward the
owner's known weak areas (Chemistry, Earth & Space Science), with instant
right/wrong feedback and a worked explanation on every question.

Created 2026-07-31.

## Live app

- **URL:** `https://p6kvk849c9-a11y.github.io/ged-prep-app/`
- **Repo:** `github.com/p6kvk849c9-a11y/ged-prep-app` — **public** (GitHub Pages
  is free only for public repos). This is a real local git repo (unlike this
  project's siblings, which are upload-by-hand) — `git push` deploys it.
- Installed on the phone via Safari → **Share → Add to Home Screen**.

## Files

| File | Role | On GitHub? |
|---|---|---|
| `index.html` | App shell — loads the question banks then `app.js` | Yes |
| `css/style.css` | All styling, light/dark aware | Yes |
| `js/app.js` | State, adaptive selection, rendering, scoring | Yes |
| `js/questions/math.js` | 40 questions — 5 math subcategories, 8 each | Yes |
| `js/questions/science-weak.js` | 38 questions — Chemistry (20), Earth & Space (18) | Yes |
| `js/questions/science-strong.js` | 24 questions — Physics, Life Science, Reasoning (8 each) | Yes |
| `manifest.json` | PWA manifest (name, icons, standalone display) | Yes |
| `sw.js` | Service worker — offline caching of the app shell + question files | Yes |
| `icons/` | Generated PNG icons (192, 512, apple-touch) | Yes |
| `README.md` | This file | Yes |
| `Session Records/` | Session history | **No — local only, gitignored** |

## How it works

- **No framework, no build step.** Vanilla HTML/CSS/JS, three `<script>` tags
  loading the question arrays as globals (`MATH_QUESTIONS`,
  `SCIENCE_WEAK_QUESTIONS`, `SCIENCE_STRONG_QUESTIONS`), concatenated in `app.js`.
- **Adaptive selection** (`js/app.js`): each of the 10 subcategories has a seed
  weight from the owner's diagnostic (Chemistry ×3, Earth & Space ×2.5, everything
  else ×1). That seed is multiplied by a live accuracy factor once ≥3 questions in
  a subcategory have been answered, so real performance gradually overrides the
  initial seed. Within a chosen subcategory, unseen questions are boosted, a
  question missed last time is boosted further, a question answered correctly
  twice in a row is suppressed, and anything in the last 8 shown is heavily
  suppressed to avoid back-to-back repeats.
- **Answer order is shuffled client-side on every question load**, independent of
  the order in the source data (`ui.choiceOrder` in `app.js`). This matters: the
  AI-generated `math.js` and `science-strong.js` files both put the correct answer
  at index 0 for 100% of their questions — a real bug caught during QA, fixed
  architecturally rather than by re-editing 64 question objects, so it's immune to
  the same skew in any future batch too.
- **Progress lives in `localStorage`** under key `gedPrepState_v1`: per-question
  attempt/correct counts and a rolling history, plus running totals. No account,
  no server, no login.
- **Offline:** the service worker (`sw.js`, cache `ged-prep-v1`) caches the app
  shell and all three question files on install, cache-first with a network
  update-in-background. Confirmed active and controlling the page after the first
  load in testing.

## Updating the app (adding more questions)

1. Append objects to the array in `js/questions/math.js`, `science-weak.js`, or
   `science-strong.js`. Schema: `{ id, topic, subcategory, difficulty, question,
   choices: [4 strings], correctIndex: 0-3, explanation }`. `id` must be unique;
   `subcategory` must exactly match one of the 10 strings in
   `SUBCATEGORY_SEED` / `SUBCATEGORY_SHORT` in `app.js` (adding an 11th
   subcategory needs an entry in both maps, plus `sw.js`'s cache list if it's a
   new file).
2. **Don't worry about answer-position bias** — it's shuffled at render time
   regardless of source order (see above). Do still double-check the arithmetic /
   facts and that `correctIndex` is right; that part isn't automatically caught.
3. If you add a new question-bank *file* (not just more entries in an existing
   one), add its `<script src>` in `index.html` **and** its path in the `ASSETS`
   array in `sw.js`, and bump `CACHE_NAME` in `sw.js` (`ged-prep-v1` → `-v2`) so
   installed phones pick up the new file instead of serving the old cached set.
4. Commit and push to `main` — GitHub Pages rebuilds automatically, usually live
   within about a minute (confirmed ~30s in this session via the Pages builds API).

## Toolchain note (this Mac)

No Homebrew, no `gh` CLI, no PIL/Pillow at the start of this session. Installed
for this project, no `sudo` used:
- **`gh` CLI** → downloaded the arm64 release zip from `cli/cli` on GitHub,
  binary placed at `~/.local/bin/gh` (not on `$PATH` by default — prefix commands
  with `export PATH="$HOME/.local/bin:$PATH"`, or add it to the shell profile to
  make it permanent). Authenticated via `gh auth login --web` (device code flow,
  approved by the owner in their own browser).
- **PWA icons** generated with a small hand-rolled PNG encoder
  (`zlib` + `struct`, no Pillow) — script was scratch-only, not kept in the repo.

## Known follow-ups

See the latest entry in `Session Records/` for the full list — the one worth
knowing without opening that folder: **the first commit's author email is the
owner's real address**, now public in this repo's history (git identity wasn't
set before the first commit). Local git config has since been switched to a
GitHub noreply address for all future commits; the exposed first commit itself
has not been rewritten yet. See Open Questions in the session record.
