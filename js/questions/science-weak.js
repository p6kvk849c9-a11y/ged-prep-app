const SCIENCE_WEAK_QUESTIONS = [
  {
    id: "sci-chem-01",
    topic: "Science",
    subcategory: "Chemistry",
    difficulty: "easy",
    question: "Which subatomic particle has a negative electric charge and is found in the space surrounding the nucleus of an atom, rather than inside the nucleus itself?",
    choices: ["Proton", "Neutron", "Electron", "Atom"],
    correctIndex: 2,
    explanation: "Electrons carry a negative charge and occupy the space around the nucleus in energy levels, or shells. Protons (positive charge) and neutrons (no charge) are packed together inside the nucleus, not outside it."
  },
  {
    id: "sci-chem-02",
    topic: "Science",
    subcategory: "Chemistry",
    difficulty: "medium",
    question: "An atom of sodium has an atomic number of 11 and a mass number of 23. How many neutrons does this atom contain?",
    choices: ["11", "12", "23", "34"],
    correctIndex: 1,
    explanation: "Mass number equals the number of protons plus neutrons. Since the atomic number (11) tells you the number of protons, subtracting protons from the mass number gives the number of neutrons: 23 minus 11 equals 12."
  },
  {
    id: "sci-chem-03",
    topic: "Science",
    subcategory: "Chemistry",
    difficulty: "easy",
    question: "Table salt (NaCl) forms when sodium and chlorine atoms bond together in a fixed ratio. Table salt is best classified as a:",
    choices: ["Element", "Compound", "Homogeneous mixture", "Heterogeneous mixture"],
    correctIndex: 1,
    explanation: "A compound is a substance made of two or more different elements chemically bonded together in a fixed ratio. Salt cannot be separated back into sodium and chlorine by physical means alone, which rules out its being a mixture, and since it contains two different elements it is not a pure element."
  },
  {
    id: "sci-chem-04",
    topic: "Science",
    subcategory: "Chemistry",
    difficulty: "medium",
    question: "A student stirs sand into water and observes that the sand settles to the bottom and remains visible as distinct particles throughout the liquid. This combination is best described as a:",
    choices: ["Compound", "Heterogeneous mixture", "Homogeneous mixture", "Pure element"],
    correctIndex: 1,
    explanation: "Because the sand and water do not blend uniformly and the sand can be seen and separated out by filtering, this is a heterogeneous mixture. No new substance formed and the composition is not the same throughout, which rules out both a compound and a homogeneous mixture like saltwater."
  },
  {
    id: "sci-chem-05",
    topic: "Science",
    subcategory: "Chemistry",
    difficulty: "easy",
    question: "Which of the following is an example of a physical change?",
    choices: ["Iron rusting", "Wood burning", "Ice melting into water", "Bread turning moldy"],
    correctIndex: 2,
    explanation: "Melting ice only changes the state of water from solid to liquid without altering its chemical identity; it is still H2O, so this is a physical change. Rusting, burning, and molding all produce new substances through chemical reactions and are therefore chemical changes."
  },
  {
    id: "sci-chem-06",
    topic: "Science",
    subcategory: "Chemistry",
    difficulty: "medium",
    question: "A student burns a piece of paper and observes ash, smoke, and heat given off. Which piece of evidence BEST supports that this was a chemical change rather than a physical change?",
    choices: ["The paper decreased in size", "The paper felt warm during burning", "New substances (ash and smoke gases) with different properties than paper were formed", "The paper changed from a solid to smaller solid pieces"],
    correctIndex: 2,
    explanation: "The defining evidence of a chemical change is the formation of new substances with properties different from the original material. Ash and smoke are chemically different from paper, showing that a chemical reaction (combustion) occurred rather than a simple physical rearrangement of the same substance."
  },
  {
    id: "sci-chem-07",
    topic: "Science",
    subcategory: "Chemistry",
    difficulty: "medium",
    question: "Consider the unbalanced equation: H2 + O2 -> H2O. Which set of coefficients correctly balances this equation?",
    choices: ["1 H2 + 1 O2 -> 1 H2O", "2 H2 + 1 O2 -> 2 H2O", "2 H2 + 2 O2 -> 2 H2O", "1 H2 + 2 O2 -> 2 H2O"],
    correctIndex: 1,
    explanation: "Balancing requires equal numbers of each type of atom on both sides. Using 2 H2 + 1 O2 -> 2 H2O gives 4 hydrogen atoms and 2 oxygen atoms on each side, which satisfies the law of conservation of mass. The other options leave hydrogen or oxygen unequal between the two sides."
  },
  {
    id: "sci-chem-08",
    topic: "Science",
    subcategory: "Chemistry",
    difficulty: "hard",
    question: "The combustion of methane is represented by the balanced equation: CH4 + 2O2 -> CO2 + 2H2O. If 3 molecules of methane react completely according to this equation, how many molecules of oxygen (O2) are required?",
    choices: ["3", "5", "6", "8"],
    correctIndex: 2,
    explanation: "The balanced equation shows a 1-to-2 ratio between methane and oxygen molecules. Multiplying both sides by 3 to match 3 methane molecules gives 3 CH4 + 6 O2, so 6 molecules of oxygen are needed for the reaction to go to completion."
  },
  {
    id: "sci-chem-09",
    topic: "Science",
    subcategory: "Chemistry",
    difficulty: "easy",
    question: "As a substance changes from a liquid to a gas, what happens to the arrangement and movement of its particles?",
    choices: ["Particles move closer together and slow down", "Particles move farther apart and speed up", "Particles stop moving entirely", "Particles form a fixed, rigid structure"],
    correctIndex: 1,
    explanation: "During vaporization, particles absorb energy, move faster, and spread much farther apart than they were in the liquid state. This is why gases have far lower density and no fixed shape or volume compared to liquids, whose particles stay close together."
  },
  {
    id: "sci-chem-10",
    topic: "Science",
    subcategory: "Chemistry",
    difficulty: "medium",
    question: "A pot of water is heated at a constant rate. Its temperature rises steadily from 20 degrees C until it reaches 100 degrees C. At that point, the temperature stays at 100 degrees C even though heating continues, until all the water has turned to steam. Why does the temperature stay constant at 100 degrees C during this stage?",
    choices: ["The water has stopped absorbing energy", "The added energy is breaking intermolecular attractions to change liquid into gas instead of raising the temperature", "The heat source has become less powerful", "The water has reached its maximum possible temperature"],
    correctIndex: 1,
    explanation: "During a phase change such as boiling, the energy added goes into overcoming the attractive forces between molecules to convert liquid into gas rather than increasing the average kinetic energy of the particles. This is why temperature plateaus at the boiling point until the phase change is fully complete."
  },
  {
    id: "sci-chem-11",
    topic: "Science",
    subcategory: "Chemistry",
    difficulty: "easy",
    question: "On the pH scale, a solution with a pH of 3 is best described as:",
    choices: ["Strongly basic", "Neutral", "Acidic", "Pure water"],
    correctIndex: 2,
    explanation: "The pH scale runs from 0 to 14, with 7 being neutral. Values below 7 are acidic and values above 7 are basic, so a pH of 3 indicates a fairly strong acid, well below the neutral point of pure water."
  },
  {
    id: "sci-chem-12",
    topic: "Science",
    subcategory: "Chemistry",
    difficulty: "medium",
    question: "A student tests four household liquids and records the following pH values:\n\nLiquid W: pH 2\nLiquid X: pH 7\nLiquid Y: pH 9\nLiquid Z: pH 12\n\nBased on this data, which liquid is the strongest base?",
    choices: ["Liquid W", "Liquid X", "Liquid Y", "Liquid Z"],
    correctIndex: 3,
    explanation: "On the pH scale, values above 7 indicate a base, and higher values indicate a stronger base. Liquid Z has the highest pH value (12) of the group, making it the most strongly basic, while Liquid W (pH 2) is the most acidic and Liquid X (pH 7) is neutral."
  },
  {
    id: "sci-chem-13",
    topic: "Science",
    subcategory: "Chemistry",
    difficulty: "medium",
    question: "One mole of any substance contains the same number of particles, a quantity known as Avogadro's number. This means that one mole of carbon atoms contains the same number of atoms as:",
    choices: ["One mole of any other element's atoms", "Twice as many atoms as one mole of oxygen", "Half as many atoms as one mole of hydrogen", "A number that depends on the atomic mass of carbon"],
    correctIndex: 0,
    explanation: "A mole is defined as a fixed count of particles, about 6.02 x 10^23, regardless of the substance. One mole of carbon atoms therefore contains exactly the same number of atoms as one mole of any other element; what differs between elements is the mass of that mole, not the particle count."
  },
  {
    id: "sci-chem-14",
    topic: "Science",
    subcategory: "Chemistry",
    difficulty: "hard",
    question: "One mole of carbon atoms has a mass of about 12 grams, and one mole of oxygen atoms has a mass of about 16 grams. Based on this, what is the approximate mass of one mole of carbon dioxide (CO2), whose molecules each contain 1 carbon atom and 2 oxygen atoms?",
    choices: ["28 grams", "32 grams", "44 grams", "48 grams"],
    correctIndex: 2,
    explanation: "The molar mass of a compound is the sum of the molar masses of the atoms in its formula. One mole of carbon (12 g) plus 2 moles of oxygen (2 times 16 g = 32 g) equals 44 grams per mole of CO2, which shows how molar mass is calculated directly from a chemical formula."
  },
  {
    id: "sci-chem-15",
    topic: "Science",
    subcategory: "Chemistry",
    difficulty: "medium",
    question: "A metal atom transfers an electron to a nonmetal atom, causing the metal to become a positively charged ion and the nonmetal to become a negatively charged ion. The oppositely charged ions then attract each other and stay together. This describes the formation of a(n):",
    choices: ["Covalent bond", "Ionic bond", "Metallic bond", "Hydrogen bond"],
    correctIndex: 1,
    explanation: "Ionic bonds form when one atom, typically a metal, transfers one or more electrons to another atom, typically a nonmetal, creating oppositely charged ions that are held together by electrostatic attraction. This differs from covalent bonds, in which atoms share electron pairs rather than transferring them."
  },
  {
    id: "sci-chem-16",
    topic: "Science",
    subcategory: "Chemistry",
    difficulty: "hard",
    question: "Two unknown compounds are tested in a lab. Compound A has a high melting point, dissolves readily in water, and conducts electricity when dissolved in water. Compound B has a low melting point, does not dissolve well in water, and does not conduct electricity in any state. Based on this evidence, what type of bonding do Compound A and Compound B most likely have?",
    choices: ["Compound A: covalent, Compound B: ionic", "Compound A: ionic, Compound B: covalent", "Compound A: metallic, Compound B: ionic", "Compound A: covalent, Compound B: metallic"],
    correctIndex: 1,
    explanation: "Ionic compounds typically have high melting points and conduct electricity when dissolved in water because they separate into freely moving charged ions. Covalent (molecular) compounds usually have lower melting points, are often less water-soluble, and do not conduct electricity because they do not form ions. Compound A's properties match ionic bonding, and Compound B's match covalent bonding."
  },
  {
    id: "sci-chem-17",
    topic: "Science",
    subcategory: "Chemistry",
    difficulty: "medium",
    question: "A periodic table entry for an element shows the following information:\n\n      8\n      O\n   Oxygen\n    16.00\n\nWhat does the number 8 represent in this periodic table entry?",
    choices: ["The atomic mass", "The number of neutrons", "The atomic number (number of protons)", "The number of valence electrons only"],
    correctIndex: 2,
    explanation: "In a standard periodic table entry, the smaller whole number positioned above the element symbol is the atomic number, which equals the number of protons in the nucleus and, for a neutral atom, also equals the number of electrons. The larger decimal number, 16.00, is the atomic mass, not the atomic number."
  },
  {
    id: "sci-chem-18",
    topic: "Science",
    subcategory: "Chemistry",
    difficulty: "hard",
    question: "Elements in the same column, or group, of the periodic table, such as lithium, sodium, and potassium, tend to have similar chemical properties. This is because elements in the same group have the same number of:",
    choices: ["Total electrons", "Neutrons", "Valence electrons (electrons in the outermost energy level)", "Protons"],
    correctIndex: 2,
    explanation: "Chemical behavior is largely determined by valence electrons, the electrons in an atom's outermost energy level. Elements in the same group share the same number of valence electrons, which is why lithium, sodium, and potassium, each with 1 valence electron, react in similar ways, such as forming ions with a plus 1 charge."
  },
  {
    id: "sci-chem-19",
    topic: "Science",
    subcategory: "Chemistry",
    difficulty: "medium",
    question: "In a sealed container, 10 grams of baking soda react completely with 20 grams of vinegar. According to the law of conservation of mass, what should be the total mass of all products formed inside the sealed container?",
    choices: ["Less than 30 grams", "Exactly 30 grams", "More than 30 grams", "It cannot be determined without knowing the products"],
    correctIndex: 1,
    explanation: "The law of conservation of mass states that mass is neither created nor destroyed in a chemical reaction, only rearranged into new substances. In a sealed container, no matter can enter or escape, so the total mass of the products must equal the total mass of the reactants: 10 g plus 20 g equals 30 g."
  },
  {
    id: "sci-chem-20",
    topic: "Science",
    subcategory: "Chemistry",
    difficulty: "hard",
    question: "A student burns a 5-gram piece of magnesium ribbon in an open dish. After burning, the student weighs the white powder (magnesium oxide) formed and finds it has a mass of 8 grams, an increase from the original 5 grams. Which explanation is consistent with the law of conservation of mass?",
    choices: ["The law of conservation of mass has been violated because mass increased", "The magnesium lost mass during burning, so the law does not apply here", "The extra 3 grams came from oxygen in the air that combined chemically with the magnesium", "The scale used to measure the magnesium oxide was inaccurate"],
    correctIndex: 2,
    explanation: "The dish was open to the air, not sealed, so the reaction was not limited to just the magnesium. Magnesium reacts with oxygen gas from the surrounding air to form magnesium oxide, so the mass of the product equals the mass of the magnesium plus the mass of oxygen that combined with it. The extra mass came from outside the dish, so conservation of mass still holds when the whole system, including the air's oxygen, is considered."
  },
  {
    id: "sci-earth-01",
    topic: "Science",
    subcategory: "Earth & Space Science",
    difficulty: "easy",
    question: "Which type of rock forms from the cooling and solidification of molten rock, such as magma or lava?",
    choices: ["Sedimentary rock", "Igneous rock", "Metamorphic rock", "Crystalline rock"],
    correctIndex: 1,
    explanation: "Igneous rock forms when molten material, magma below the surface or lava above it, cools and crystallizes into solid rock. Sedimentary rock instead forms from compacted and cemented sediment, and metamorphic rock forms when existing rock is transformed by heat and pressure."
  },
  {
    id: "sci-earth-02",
    topic: "Science",
    subcategory: "Earth & Space Science",
    difficulty: "medium",
    question: "A rock deep within Earth's crust is subjected to intense heat and pressure, but it does not melt. Instead, its mineral structure and texture change while it remains solid. This process transforms the original rock into a:",
    choices: ["Igneous rock", "Sedimentary rock", "Metamorphic rock", "Magmatic rock"],
    correctIndex: 2,
    explanation: "Metamorphic rocks form when an existing rock, whether igneous, sedimentary, or even another metamorphic rock, is altered by heat and pressure without fully melting. This changes its mineral arrangement and texture, as seen when limestone becomes marble or shale becomes slate."
  },
  {
    id: "sci-earth-03",
    topic: "Science",
    subcategory: "Earth & Space Science",
    difficulty: "easy",
    question: "According to the theory of plate tectonics, Earth's outer shell is broken into large sections called tectonic plates, which:",
    choices: ["Remain perfectly still and never move", "Slowly move due to convection currents in the mantle beneath them", "Only exist under the oceans", "Are all made of solid iron"],
    correctIndex: 1,
    explanation: "Tectonic plates rest on the slowly flowing mantle below them and are moved gradually, typically just a few centimeters per year, largely driven by convection currents in the mantle. This plate motion causes earthquakes, volcanic activity, and the formation of mountain ranges along plate boundaries."
  },
  {
    id: "sci-earth-04",
    topic: "Science",
    subcategory: "Earth & Space Science",
    difficulty: "hard",
    question: "A GPS monitoring station records the distance between two points on opposite sides of a mid-ocean ridge over several years:\n\nYear 2016: 100.00 meters apart\nYear 2020: 100.08 meters apart\nYear 2024: 100.16 meters apart\n\nBased on this data and the theory of plate tectonics, what is the BEST explanation for this pattern?",
    choices: ["The measuring equipment is malfunctioning and drifting over time", "The two tectonic plates are diverging at the ridge as magma rises and creates new crust", "The two points are on the same plate and moving together", "Ocean currents are pushing the GPS stations closer together"],
    correctIndex: 1,
    explanation: "A steady, gradual increase in distance between points on either side of a mid-ocean ridge is classic evidence of a divergent plate boundary, where magma rises to fill the gap and forms new oceanic crust, pushing the plates apart. The data shows about 2 centimeters of separation per year, which matches typical real-world seafloor spreading rates."
  },
  {
    id: "sci-earth-05",
    topic: "Science",
    subcategory: "Earth & Space Science",
    difficulty: "medium",
    question: "A river carries sand, silt, and small rocks downstream. As the river slows and widens near its mouth where it meets the ocean, the sediment settles out and builds up, forming a delta. This settling and buildup of sediment is called:",
    choices: ["Weathering", "Erosion", "Deposition", "Sublimation"],
    correctIndex: 2,
    explanation: "Deposition is the process by which sediment carried by water, wind, or ice is dropped and accumulates in a new location, often when the transporting force, such as a river's current, slows down. This differs from weathering, which breaks down rock, and erosion, which transports the loosened material."
  },
  {
    id: "sci-earth-06",
    topic: "Science",
    subcategory: "Earth & Space Science",
    difficulty: "easy",
    question: "In the water cycle, the process by which liquid water at Earth's surface is heated and turns into water vapor in the atmosphere is called:",
    choices: ["Condensation", "Evaporation", "Precipitation", "Infiltration"],
    correctIndex: 1,
    explanation: "Evaporation occurs when heat energy, mainly from the sun, causes liquid water at the surface of oceans, lakes, and rivers to turn into water vapor and rise into the atmosphere. This begins the part of the water cycle that continues with condensation into clouds and eventually precipitation back to Earth."
  },
  {
    id: "sci-earth-07",
    topic: "Science",
    subcategory: "Earth & Space Science",
    difficulty: "medium",
    question: "Water vapor rises into the atmosphere, cools, and forms tiny droplets that collect together to form clouds. This process of water vapor changing back into liquid water droplets is called:",
    choices: ["Evaporation", "Condensation", "Transpiration", "Runoff"],
    correctIndex: 1,
    explanation: "Condensation is the process by which water vapor, a gas, cools and changes into liquid water droplets, forming clouds. This is the reverse of evaporation and is a key step leading to precipitation once the droplets become heavy enough to fall."
  },
  {
    id: "sci-earth-08",
    topic: "Science",
    subcategory: "Earth & Space Science",
    difficulty: "easy",
    question: "Weather and climate are related but different concepts. Which statement correctly distinguishes the two?",
    choices: ["Weather describes long-term averages, while climate describes daily conditions", "Weather describes the atmospheric conditions on a given day, while climate describes the average weather patterns of a region over many years", "Weather and climate mean exactly the same thing", "Climate only refers to temperature, while weather refers to all atmospheric conditions"],
    correctIndex: 1,
    explanation: "Weather refers to short-term, day-to-day atmospheric conditions, such as today's temperature or whether it is raining, while climate describes the long-term average weather patterns of a region, typically measured over 30 years or more, including typical temperature ranges and precipitation."
  },
  {
    id: "sci-earth-09",
    topic: "Science",
    subcategory: "Earth & Space Science",
    difficulty: "hard",
    question: "A scientist records the average monthly temperature for a city over 30 years to build a climate profile:\n\nJan: 2C   Apr: 12C   Jul: 27C   Oct: 14C\n\nOn a particular day in July this year, the temperature unexpectedly drops to 15C due to a passing storm system. Which statement correctly interprets this data?",
    choices: ["The city's climate has changed because the July temperature was unusually low", "This single day's temperature is a weather event and does not by itself indicate a change in the region's climate", "The 30-year average is now invalid and must be recalculated using only this day", "Weather and climate describe the same 30-year time period, so this proves the data is wrong"],
    correctIndex: 1,
    explanation: "A single unusual temperature reading on one day is a short-term weather event, not evidence of climate change, which refers to shifts in long-term averages measured over decades. One anomalous cool day in July does not override or invalidate a 30-year climate average, since climate trends require many years of consistent data to establish."
  },
  {
    id: "sci-earth-10",
    topic: "Science",
    subcategory: "Earth & Space Science",
    difficulty: "medium",
    question: "Which layer of the Earth is the thin, solid, rocky outer layer on which we live, and which is broken into the tectonic plates?",
    choices: ["Inner core", "Outer core", "Mantle", "Crust"],
    correctIndex: 3,
    explanation: "The crust is Earth's thin, solid, outermost layer, broken into the tectonic plates that move slowly atop the more plastic mantle below. Beneath the mantle lie the liquid outer core and the solid inner core, both composed mostly of iron and nickel."
  },
  {
    id: "sci-earth-11",
    topic: "Science",
    subcategory: "Earth & Space Science",
    difficulty: "easy",
    question: "Which of the following correctly lists the order of the planets from closest to farthest from the Sun, starting with Mercury?",
    choices: ["Mercury, Venus, Earth, Mars", "Mercury, Earth, Venus, Mars", "Venus, Mercury, Earth, Mars", "Mars, Venus, Earth, Mercury"],
    correctIndex: 0,
    explanation: "The correct order of the four inner planets outward from the Sun is Mercury, Venus, Earth, and Mars. Mercury is closest to the Sun because it has the smallest average orbital distance, and each planet listed after it orbits progressively farther out."
  },
  {
    id: "sci-earth-12",
    topic: "Science",
    subcategory: "Earth & Space Science",
    difficulty: "medium",
    question: "The table below shows the approximate average distance of four planets from the Sun:\n\nPlanet A: 150 million km\nPlanet B: 228 million km\nPlanet C: 108 million km\nPlanet D: 780 million km\n\nBased on this data, which planet takes the LONGEST time to complete one orbit around the Sun?",
    choices: ["Planet A", "Planet B", "Planet C", "Planet D"],
    correctIndex: 3,
    explanation: "Planets that orbit farther from the Sun take longer to complete one orbit because they travel a longer path at a slower orbital speed. Planet D, with the greatest distance of the four at 780 million km, roughly Jupiter's distance from the Sun, would have the longest orbital period."
  },
  {
    id: "sci-earth-13",
    topic: "Science",
    subcategory: "Earth & Space Science",
    difficulty: "medium",
    question: "The Moon appears to change shape in the sky over about a month, cycling through phases such as new moon, first quarter, full moon, and last quarter. What causes these phases?",
    choices: ["The Moon's shadow falls on the Earth", "The amount of the Moon's sunlit half that is visible from Earth changes as the Moon orbits Earth", "The Moon changes its actual physical shape", "Earth's shadow covers different parts of the Moon each night"],
    correctIndex: 1,
    explanation: "The Moon does not produce its own light; it reflects sunlight, and half of it is always illuminated by the Sun. As the Moon orbits Earth, we see varying portions of that sunlit half from our vantage point, which creates the cycle of phases. This is unrelated to Earth's shadow, which only causes eclipses."
  },
  {
    id: "sci-earth-14",
    topic: "Science",
    subcategory: "Earth & Space Science",
    difficulty: "hard",
    question: "A lunar eclipse occurs when Earth passes directly between the Sun and the Moon, casting Earth's shadow onto the Moon. Based on this, during which Moon phase can a lunar eclipse only occur?",
    choices: ["New moon", "First quarter", "Full moon", "Last quarter"],
    correctIndex: 2,
    explanation: "A lunar eclipse requires the Sun, Earth, and Moon to be nearly aligned in that order, Sun-Earth-Moon, which only happens when the Moon is on the opposite side of Earth from the Sun, during a full moon. By contrast, a solar eclipse, where the Moon passes between the Sun and Earth, can only occur during a new moon."
  },
  {
    id: "sci-earth-15",
    topic: "Science",
    subcategory: "Earth & Space Science",
    difficulty: "medium",
    question: "The Northern Hemisphere experiences summer in July while the Southern Hemisphere experiences winter at the same time. What is the primary cause of the seasons?",
    choices: ["Earth is closer to the Sun during summer months", "The tilt of Earth's axis causes different hemispheres to receive more direct sunlight at different times of the year", "The Sun's energy output changes throughout the year", "Earth's orbit is not a perfect circle, causing distance from the Sun to vary"],
    correctIndex: 1,
    explanation: "Earth's axis is tilted about 23.5 degrees relative to its orbital plane. As Earth orbits the Sun, this tilt causes the Northern or Southern Hemisphere to receive more direct, concentrated sunlight for part of the year, creating summer, while the other hemisphere receives more indirect sunlight, creating winter. Earth's distance from the Sun changes only slightly during its orbit and is not the cause of the seasons."
  },
  {
    id: "sci-earth-16",
    topic: "Science",
    subcategory: "Earth & Space Science",
    difficulty: "hard",
    question: "Earth's orbit around the Sun is slightly elliptical, and Earth is actually closest to the Sun in early January and farthest from the Sun in early July. Given this fact, which conclusion is best supported about the cause of seasons?",
    choices: ["Since the Northern Hemisphere has summer in July, when Earth is farthest from the Sun, distance from the Sun cannot be the main cause of seasons", "Since Earth is closest to the Sun in January, this proves January is summer everywhere on Earth", "Distance from the Sun is the only factor that determines seasonal temperature", "This data contradicts the axial tilt explanation for seasons"],
    correctIndex: 0,
    explanation: "If distance from the Sun caused the seasons, the whole planet would experience summer at the same time, when Earth is closest to the Sun, and winter at the same time, when it is farthest. Since the Northern Hemisphere actually has summer in July, when Earth is farthest from the Sun, this data rules out distance as the cause and instead supports axial tilt, which explains why the two hemispheres experience opposite seasons at the same time."
  },
  {
    id: "sci-earth-17",
    topic: "Science",
    subcategory: "Earth & Space Science",
    difficulty: "medium",
    question: "Most weather phenomena, such as clouds, rain, and storms, occur in which layer of Earth's atmosphere, the one closest to the surface?",
    choices: ["Stratosphere", "Troposphere", "Mesosphere", "Thermosphere"],
    correctIndex: 1,
    explanation: "The troposphere is the lowest layer of the atmosphere, extending from Earth's surface up to roughly 8 to 15 kilometers. It contains most of the atmosphere's water vapor and is where nearly all weather occurs, while the stratosphere above it contains the ozone layer and is much more stable."
  },
  {
    id: "sci-earth-18",
    topic: "Science",
    subcategory: "Earth & Space Science",
    difficulty: "medium",
    question: "Our Sun is one of many stars located within a vast collection of stars, gas, and dust called the Milky Way, which itself is just one of billions of such collections in the observable universe. What term describes this large collection that contains our solar system?",
    choices: ["Solar system", "Galaxy", "Nebula", "Constellation"],
    correctIndex: 1,
    explanation: "A galaxy is an enormous, gravitationally bound collection of billions of stars, gas, and dust. Our Sun and solar system are located within the Milky Way galaxy, which is just one of an estimated hundreds of billions of galaxies in the observable universe, a scale far larger than a single solar system or a constellation, which is simply an apparent pattern of stars as seen from Earth."
  }
];
