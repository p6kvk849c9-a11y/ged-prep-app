const MATH_QUESTIONS = [
  // ---------- Quadratics & Factoring ----------
  {
    id: "math-quad-01",
    topic: "Math",
    subcategory: "Quadratics & Factoring",
    difficulty: "easy",
    question: "Factor completely: x^2 + 5x + 6",
    choices: ["(x + 2)(x + 3)", "(x + 1)(x + 6)", "(x - 2)(x - 3)", "(x + 2)(x - 3)"],
    correctIndex: 0,
    explanation: "You need two numbers that multiply to 6 and add to 5, which are 2 and 3. So x^2 + 5x + 6 factors as (x + 2)(x + 3). Checking by FOIL: x*x + 3x + 2x + 6 = x^2 + 5x + 6, which matches the original expression."
  },
  {
    id: "math-quad-02",
    topic: "Math",
    subcategory: "Quadratics & Factoring",
    difficulty: "easy",
    question: "Solve for x: x^2 - 9 = 0",
    choices: ["x = 3 or x = -3", "x = 9 or x = -9", "x = 3 only", "x = -3 only"],
    correctIndex: 0,
    explanation: "Add 9 to both sides to get x^2 = 9, then take the square root of both sides. Remember that a square root has two solutions: x = 3 and x = -3, since both 3^2 and (-3)^2 equal 9. A common mistake is to only report the positive root and forget the negative one."
  },
  {
    id: "math-quad-03",
    topic: "Math",
    subcategory: "Quadratics & Factoring",
    difficulty: "medium",
    question: "Factor completely: x^2 - 2x - 15",
    choices: ["(x - 5)(x + 3)", "(x + 5)(x - 3)", "(x - 15)(x + 1)", "(x - 5)(x - 3)"],
    correctIndex: 0,
    explanation: "You need two numbers that multiply to -15 and add to -2. Those numbers are -5 and 3, so the factored form is (x - 5)(x + 3). Watch out for sign errors: (x + 5)(x - 3) multiplies out to x^2 + 2x - 15, which has the wrong middle term."
  },
  {
    id: "math-quad-04",
    topic: "Math",
    subcategory: "Quadratics & Factoring",
    difficulty: "medium",
    question: "Solve for x: x^2 + 3x - 10 = 0",
    choices: ["x = -5 or x = 2", "x = 5 or x = -2", "x = -5 or x = -2", "x = 5 or x = 2"],
    correctIndex: 0,
    explanation: "Find two numbers that multiply to -10 and add to 3: those are 5 and -2, giving the factored form (x + 5)(x - 2) = 0. Setting each factor equal to zero gives x + 5 = 0 (so x = -5) and x - 2 = 0 (so x = 2). Always double-check by substituting both roots back into the original equation."
  },
  {
    id: "math-quad-05",
    topic: "Math",
    subcategory: "Quadratics & Factoring",
    difficulty: "medium",
    question: "A ball is thrown into the air, and its height in feet is modeled by h = -t^2 + 4t + 5, where t is the time in seconds. At what time does the ball hit the ground (h = 0)?",
    choices: ["5 seconds", "1 second", "4 seconds", "-1 second"],
    correctIndex: 0,
    explanation: "Set the height equal to 0: -t^2 + 4t + 5 = 0. Multiply both sides by -1 to get t^2 - 4t - 5 = 0, which factors as (t - 5)(t + 1) = 0, giving t = 5 or t = -1. Since time cannot be negative, the ball hits the ground at t = 5 seconds."
  },
  {
    id: "math-quad-06",
    topic: "Math",
    subcategory: "Quadratics & Factoring",
    difficulty: "medium",
    question: "Use the quadratic formula, x = (-b ± sqrt(b^2 - 4ac)) / 2a, to solve: 2x^2 + 5x - 3 = 0",
    choices: ["x = 1/2 or x = -3", "x = -1/2 or x = 3", "x = 1/2 or x = 3", "x = 3 or x = -3"],
    correctIndex: 0,
    explanation: "Here a = 2, b = 5, c = -3. The discriminant is b^2 - 4ac = 25 - 4(2)(-3) = 25 + 24 = 49, and sqrt(49) = 7. So x = (-5 ± 7) / 4, which gives x = 2/4 = 1/2 or x = -12/4 = -3. Both values check out when substituted into the original equation."
  },
  {
    id: "math-quad-07",
    topic: "Math",
    subcategory: "Quadratics & Factoring",
    difficulty: "hard",
    question: "Use the quadratic formula to solve x^2 - 6x + 4 = 0. Give your answer in simplest radical form.",
    choices: ["x = 3 ± sqrt(5)", "x = 6 ± sqrt(5)", "x = 3 ± sqrt(20)", "x = -3 ± sqrt(5)"],
    correctIndex: 0,
    explanation: "Here a = 1, b = -6, c = 4, so the discriminant is (-6)^2 - 4(1)(4) = 36 - 16 = 20. Then x = (6 ± sqrt(20)) / 2. Since sqrt(20) simplifies to 2*sqrt(5), this becomes x = (6 ± 2sqrt(5)) / 2 = 3 ± sqrt(5) after dividing every term by 2."
  },
  {
    id: "math-quad-08",
    topic: "Math",
    subcategory: "Quadratics & Factoring",
    difficulty: "hard",
    question: "The graph of y = x^2 - 4x + 1 is a parabola. What are the coordinates of its vertex?",
    choices: ["(2, -3)", "(2, 3)", "(-2, -3)", "(4, 1)"],
    correctIndex: 0,
    explanation: "For y = ax^2 + bx + c, the vertex's x-coordinate is -b/2a. Here a = 1 and b = -4, so x = -(-4)/2(1) = 4/2 = 2. Substitute x = 2 back into the equation: y = (2)^2 - 4(2) + 1 = 4 - 8 + 1 = -3, so the vertex is (2, -3)."
  },

  // ---------- Linear Equations & Slope ----------
  {
    id: "math-lin-01",
    topic: "Math",
    subcategory: "Linear Equations & Slope",
    difficulty: "easy",
    question: "Find the slope of the line that passes through the points (2, 3) and (6, 11).",
    choices: ["2", "1/2", "-2", "4"],
    correctIndex: 0,
    explanation: "Slope is the change in y divided by the change in x: (11 - 3) / (6 - 2) = 8 / 4 = 2. A common error is flipping the fraction to get 4/8 = 1/2, so always keep rise over run in the same order for both points."
  },
  {
    id: "math-lin-02",
    topic: "Math",
    subcategory: "Linear Equations & Slope",
    difficulty: "easy",
    question: "What is the slope of the line given by the equation y = -3x + 7?",
    choices: ["-3", "7", "3", "-7"],
    correctIndex: 0,
    explanation: "An equation written in slope-intercept form, y = mx + b, has slope m and y-intercept b. Here m = -3, so the slope of the line is -3. Do not confuse the slope with the y-intercept, which is 7 here."
  },
  {
    id: "math-lin-03",
    topic: "Math",
    subcategory: "Linear Equations & Slope",
    difficulty: "medium",
    question: "Write the equation, in slope-intercept form, of the line that has a slope of 4 and passes through the point (1, 5).",
    choices: ["y = 4x + 1", "y = 4x - 4", "y = 4x + 9", "y = 4x + 5"],
    correctIndex: 0,
    explanation: "Start with point-slope form: y - 5 = 4(x - 1). Distribute the 4 to get y - 5 = 4x - 4, then add 5 to both sides: y = 4x - 4 + 5 = 4x + 1. A common mistake is forgetting to add the 5 back in, which leaves the incomplete answer y = 4x - 4."
  },
  {
    id: "math-lin-04",
    topic: "Math",
    subcategory: "Linear Equations & Slope",
    difficulty: "medium",
    question: "A line passes through (-2, 4) and (2, -4). What is its slope?",
    choices: ["-2", "2", "-1/2", "4"],
    correctIndex: 0,
    explanation: "Using the slope formula: (-4 - 4) / (2 - (-2)) = -8 / 4 = -2. A frequent error is mixing up the order of subtraction between the x-values and y-values, which flips the sign and gives the wrong slope of 2."
  },
  {
    id: "math-lin-05",
    topic: "Math",
    subcategory: "Linear Equations & Slope",
    difficulty: "medium",
    question: "Which line is parallel to y = 2x - 5?",
    choices: ["y = 2x + 3", "y = -1/2x - 5", "y = -2x - 5", "y = 5x - 2"],
    correctIndex: 0,
    explanation: "Parallel lines always have the same slope but different y-intercepts. The given line has slope 2, so any line of the form y = 2x + b (with b not equal to -5) is parallel to it. y = 2x + 3 fits this since it has slope 2 and a different intercept."
  },
  {
    id: "math-lin-06",
    topic: "Math",
    subcategory: "Linear Equations & Slope",
    difficulty: "medium",
    question: "Which line is perpendicular to y = -1/3x + 2?",
    choices: ["y = 3x - 1", "y = -1/3x + 5", "y = -3x + 2", "y = 1/3x - 1"],
    correctIndex: 0,
    explanation: "Perpendicular lines have slopes that are negative reciprocals of each other. The given line has slope -1/3, so the perpendicular slope is the reciprocal flipped and sign-changed: 3. Only y = 3x - 1 has this slope; y = -3x + 2 forgot to flip the sign, and y = -1/3x + 5 is parallel, not perpendicular."
  },
  {
    id: "math-lin-07",
    topic: "Math",
    subcategory: "Linear Equations & Slope",
    difficulty: "hard",
    question: "A line passes through (3, -1) and is parallel to the line 2x + y = 6. Write its equation in slope-intercept form.",
    choices: ["y = -2x + 5", "y = -2x - 5", "y = 2x - 7", "y = -2x + 1"],
    correctIndex: 0,
    explanation: "First rewrite 2x + y = 6 in slope-intercept form: y = -2x + 6, so its slope is -2. A parallel line has the same slope, so use point-slope form with (3, -1): y - (-1) = -2(x - 3), which becomes y + 1 = -2x + 6, and simplifies to y = -2x + 5."
  },
  {
    id: "math-lin-08",
    topic: "Math",
    subcategory: "Linear Equations & Slope",
    difficulty: "hard",
    question: "A line has an x-intercept of 4 and a y-intercept of -2. What is the equation of the line in slope-intercept form?",
    choices: ["y = 1/2x - 2", "y = -1/2x - 2", "y = 2x - 2", "y = 1/2x + 4"],
    correctIndex: 0,
    explanation: "The intercepts give two points on the line: (4, 0) and (0, -2). The slope is (0 - (-2)) / (4 - 0) = 2/4 = 1/2. Since the y-intercept is -2, the equation is y = 1/2x - 2; a common error is flipping the slope to get 2x - 2 by using run over rise instead of rise over run."
  },

  // ---------- Inequalities ----------
  {
    id: "math-ineq-01",
    topic: "Math",
    subcategory: "Inequalities",
    difficulty: "easy",
    question: "Solve for x: x + 7 < 12",
    choices: ["x < 5", "x < 19", "x > 5", "x < -5"],
    correctIndex: 0,
    explanation: "Subtract 7 from both sides of the inequality: x + 7 - 7 < 12 - 7, which gives x < 5. Since you only subtracted a positive number, the direction of the inequality sign does not change."
  },
  {
    id: "math-ineq-02",
    topic: "Math",
    subcategory: "Inequalities",
    difficulty: "easy",
    question: "Solve for x: -3x > 12",
    choices: ["x < -4", "x > -4", "x < 4", "x > 4"],
    correctIndex: 0,
    explanation: "Divide both sides by -3 to isolate x: x > 12 / -3, or x > -4. Because you divided by a negative number, the inequality sign must flip direction, giving the correct answer x < -4."
  },
  {
    id: "math-ineq-03",
    topic: "Math",
    subcategory: "Inequalities",
    difficulty: "medium",
    question: "Solve: 2x - 5 ≤ 9. Which describes the graph of the solution on a number line?",
    choices: ["Closed circle at 7, shading left", "Closed circle at 7, shading right", "Open circle at 7, shading left", "Closed circle at 2, shading left"],
    correctIndex: 0,
    explanation: "Add 5 to both sides: 2x ≤ 14, then divide by 2: x ≤ 7. Since the inequality includes 'equal to,' the graph uses a closed (filled-in) circle at 7, and since x is less than or equal to 7, the shading goes to the left."
  },
  {
    id: "math-ineq-04",
    topic: "Math",
    subcategory: "Inequalities",
    difficulty: "medium",
    question: "Solve for x: -2x + 3 > 11",
    choices: ["x < -4", "x > -4", "x < 4", "x > 4"],
    correctIndex: 0,
    explanation: "Subtract 3 from both sides: -2x > 8. Then divide both sides by -2, remembering to flip the inequality sign because you are dividing by a negative number: x < -4. Forgetting to flip the sign is the most common mistake on this type of problem."
  },
  {
    id: "math-ineq-05",
    topic: "Math",
    subcategory: "Inequalities",
    difficulty: "medium",
    question: "Solve the compound inequality: -3 < 2x + 1 ≤ 7",
    choices: ["-2 < x ≤ 3", "-2 ≤ x < 3", "-4 < x ≤ 6", "-2 < x < 3"],
    correctIndex: 0,
    explanation: "Perform the same operation on all three parts of the inequality. First subtract 1 from each part: -4 < 2x ≤ 6. Then divide each part by 2: -2 < x ≤ 3, keeping the strict inequality on the left and the 'equal to' on the right exactly as they were on the original inequality."
  },
  {
    id: "math-ineq-06",
    topic: "Math",
    subcategory: "Inequalities",
    difficulty: "medium",
    question: "A vending machine requires at least $1.25 to dispense an item. You have already inserted $0.35. Solve for m, the additional money in dollars needed so that the total is enough.",
    choices: ["m ≥ 0.90", "m ≥ 1.60", "m ≤ 0.90", "m ≥ 0.35"],
    correctIndex: 0,
    explanation: "The total amount inserted must be at least $1.25, so set up the inequality 0.35 + m ≥ 1.25. Subtracting 0.35 from both sides gives m ≥ 0.90, meaning at least 90 more cents are needed. The inequality stays 'greater than or equal to' since only a positive number was subtracted."
  },
  {
    id: "math-ineq-07",
    topic: "Math",
    subcategory: "Inequalities",
    difficulty: "hard",
    question: "Solve: 4(x - 2) ≥ 3x + 5, and describe the graph of the solution.",
    choices: ["Closed circle at 13, shading right", "Closed circle at 13, shading left", "Open circle at 13, shading right", "Closed circle at -13, shading right"],
    correctIndex: 0,
    explanation: "Distribute the 4 on the left side: 4x - 8 ≥ 3x + 5. Subtract 3x from both sides: x - 8 ≥ 5, then add 8 to both sides: x ≥ 13. Because the inequality includes 'equal to', the graph shows a closed circle at 13 with shading to the right, toward larger values."
  },
  {
    id: "math-ineq-08",
    topic: "Math",
    subcategory: "Inequalities",
    difficulty: "hard",
    question: "Solve the compound inequality and describe its graph: 3x + 1 < -8 or 2x - 5 > 9",
    choices: ["x < -3 or x > 7 (open circles at -3 and 7, shading outward)", "x < -3 or x > 7 (closed circles at -3 and 7, shading outward)", "-3 < x < 7 (open circles, shading between)", "x < -3 and x > 7 (open circles, shading outward)"],
    correctIndex: 0,
    explanation: "Solve each inequality separately. From 3x + 1 < -8: 3x < -9, so x < -3. From 2x - 5 > 9: 2x > 14, so x > 7. Since the two parts are joined by 'or', the solution is x < -3 or x > 7, graphed with open circles at both -3 and 7 (since neither inequality includes 'equal to') with shading pointing outward, away from each other."
  },

  // ---------- Composite Geometry & Measurement ----------
  {
    id: "math-geo-01",
    topic: "Math",
    subcategory: "Composite Geometry & Measurement",
    difficulty: "easy",
    question: "Find the area of a rectangle with a length of 8 cm and a width of 5 cm.",
    choices: ["40 cm^2", "13 cm^2", "26 cm^2", "80 cm^2"],
    correctIndex: 0,
    explanation: "The area of a rectangle is length times width: 8 cm x 5 cm = 40 cm^2. The distractor 13 cm^2 mistakenly adds the dimensions instead of multiplying, and 26 cm^2 is the perimeter (2 x (8 + 5)) rather than the area."
  },
  {
    id: "math-geo-02",
    topic: "Math",
    subcategory: "Composite Geometry & Measurement",
    difficulty: "easy",
    question: "Find the volume of a rectangular box with length 4 ft, width 3 ft, and height 2 ft.",
    choices: ["24 ft^3", "9 ft^3", "18 ft^3", "48 ft^3"],
    correctIndex: 0,
    explanation: "The volume of a rectangular prism is length times width times height: 4 x 3 x 2 = 24 ft^3. Make sure to multiply all three dimensions rather than adding them (which would give 9) or only using two of them."
  },
  {
    id: "math-geo-03",
    topic: "Math",
    subcategory: "Composite Geometry & Measurement",
    difficulty: "medium",
    question: "A garden plot is shaped like a 10 in by 6 in rectangle with a semicircle attached to one of the 6-in sides (the semicircle's diameter is 6 in). Using pi ≈ 3.14, find the total area, rounded to the nearest tenth.",
    choices: ["74.1 in^2", "88.3 in^2", "60.0 in^2", "116.5 in^2"],
    correctIndex: 0,
    explanation: "The rectangle's area is 10 x 6 = 60 in^2. The semicircle has a radius of 3 in (half the diameter), so its area is (1/2) x pi x r^2 = 0.5 x 3.14 x 9 = 14.13 in^2. Adding the two parts gives 60 + 14.13 = 74.13, which rounds to 74.1 in^2; using the full circle area instead of half of it would give the incorrect 88.3 in^2."
  },
  {
    id: "math-geo-04",
    topic: "Math",
    subcategory: "Composite Geometry & Measurement",
    difficulty: "medium",
    question: "A cylinder has a radius of 3 cm and a height of 10 cm. Find its volume in terms of pi.",
    choices: ["90pi cm^3", "30pi cm^3", "360pi cm^3", "60pi cm^3"],
    correctIndex: 0,
    explanation: "The volume of a cylinder is pi x r^2 x h. Substituting r = 3 and h = 10 gives pi x 9 x 10 = 90pi cm^3. The distractor 30pi cm^3 comes from forgetting to square the radius, and 360pi cm^3 comes from mistakenly using the diameter (6) in place of the radius."
  },
  {
    id: "math-geo-05",
    topic: "Math",
    subcategory: "Composite Geometry & Measurement",
    difficulty: "medium",
    question: "A cube has a surface area of 96 square inches. What is the length of one edge?",
    choices: ["4 in", "16 in", "8 in", "24 in"],
    correctIndex: 0,
    explanation: "A cube's surface area formula is 6s^2, where s is the edge length. Setting 6s^2 = 96 gives s^2 = 16, and taking the square root gives s = 4 in. The distractor 16 in comes from stopping at s^2 = 16 and forgetting to take the square root."
  },
  {
    id: "math-geo-06",
    topic: "Math",
    subcategory: "Composite Geometry & Measurement",
    difficulty: "medium",
    question: "A rectangular garden measures 12 ft by 9 ft. A gardener wants to buy edging for the entire perimeter, sold only in whole yards (3 ft = 1 yard). How many yards of edging are needed?",
    choices: ["14 yards", "42 yards", "21 yards", "7 yards"],
    correctIndex: 0,
    explanation: "First find the perimeter: 2 x (12 + 9) = 2 x 21 = 42 ft. Since edging is sold in yards and 1 yard = 3 ft, convert by dividing: 42 / 3 = 14 yards. Forgetting to convert from feet to yards would incorrectly leave the answer as 42."
  },
  {
    id: "math-geo-07",
    topic: "Math",
    subcategory: "Composite Geometry & Measurement",
    difficulty: "hard",
    question: "A solid figure is made of a cylinder (radius 4 in, height 10 in) with a cone (same radius, height 3 in) on top. Find the total volume of the solid in terms of pi.",
    choices: ["176pi in^3", "208pi in^3", "160pi in^3", "224pi in^3"],
    correctIndex: 0,
    explanation: "The cylinder's volume is pi x r^2 x h = pi x 16 x 10 = 160pi in^3. The cone's volume is (1/3) x pi x r^2 x h = (1/3) x pi x 16 x 3 = 16pi in^3. Adding them gives 160pi + 16pi = 176pi in^3; forgetting the 1/3 factor for the cone would incorrectly give 208pi."
  },
  {
    id: "math-geo-08",
    topic: "Math",
    subcategory: "Composite Geometry & Measurement",
    difficulty: "hard",
    question: "A cylindrical water tank has a volume of 2,512 cubic feet and a height of 8 feet. Using pi ≈ 3.14, find the radius of the tank, rounded to the nearest foot.",
    choices: ["10 ft", "100 ft", "314 ft", "5 ft"],
    correctIndex: 0,
    explanation: "Start with the volume formula V = pi x r^2 x h, so 2512 = 3.14 x r^2 x 8 = 25.12 x r^2. Dividing gives r^2 = 2512 / 25.12 = 100, and taking the square root gives r = 10 ft. The distractor 100 ft comes from stopping at r^2 = 100 without taking the square root."
  },

  // ---------- Multi-Step Word Problems ----------
  {
    id: "math-word-01",
    topic: "Math",
    subcategory: "Multi-Step Word Problems",
    difficulty: "easy",
    question: "A shirt originally costs $40. It is on sale for 25% off. What is the sale price?",
    choices: ["$30", "$10", "$35", "$32"],
    correctIndex: 0,
    explanation: "First find 25% of $40: 0.25 x 40 = $10, which is the discount amount. Subtract the discount from the original price: $40 - $10 = $30. The distractor $10 is the discount amount itself, not the final sale price."
  },
  {
    id: "math-word-02",
    topic: "Math",
    subcategory: "Multi-Step Word Problems",
    difficulty: "easy",
    question: "Maria worked 6 hours at $12 per hour and also earned a $15 bonus. How much did she earn in total that day?",
    choices: ["$87", "$72", "$102", "$75"],
    correctIndex: 0,
    explanation: "First find her hourly earnings: 6 x $12 = $72. Then add the bonus: $72 + $15 = $87. The distractor $72 leaves out the bonus entirely, a common error when a problem has more than one part to combine."
  },
  {
    id: "math-word-03",
    topic: "Math",
    subcategory: "Multi-Step Word Problems",
    difficulty: "medium",
    question: "A store marks up the wholesale price of a jacket by 40% to get its retail price. If the retail price is $84, what was the wholesale price?",
    choices: ["$60", "$50.40", "$117.60", "$70"],
    correctIndex: 0,
    explanation: "Since the retail price is 140% of the wholesale price, set up the equation 1.40 x w = 84, where w is the wholesale price. Dividing both sides by 1.40 gives w = 84 / 1.40 = $60. Multiplying $84 by 1.40 again (instead of dividing) would give the incorrect distractor $117.60."
  },
  {
    id: "math-word-04",
    topic: "Math",
    subcategory: "Multi-Step Word Problems",
    difficulty: "medium",
    question: "A recipe calls for a ratio of 2 cups of flour to 3 cups of sugar. If a baker uses 9 cups of sugar, how many cups of flour are needed to keep the same ratio?",
    choices: ["6 cups", "13.5 cups", "4.5 cups", "7 cups"],
    correctIndex: 0,
    explanation: "Set up a proportion: 2/3 = x/9, where x is the amount of flour. Cross-multiplying gives 3x = 18, so x = 6 cups. The distractor 13.5 cups comes from flipping the ratio and multiplying 9 by 3/2 instead of 2/3."
  },
  {
    id: "math-word-05",
    topic: "Math",
    subcategory: "Multi-Step Word Problems",
    difficulty: "medium",
    question: "A phone plan costs $35 per month plus $0.10 for each text message sent over a 500-text limit. If a customer's bill was $47, how many texts over the limit did they send?",
    choices: ["120", "12", "1200", "47"],
    correctIndex: 0,
    explanation: "First subtract the base cost from the total bill to find the overage charge: $47 - $35 = $12. Then divide by the cost per extra text: $12 / $0.10 = 120 texts over the limit. The distractor 12 stops after finding the overage charge in dollars without converting it to a number of texts."
  },
  {
    id: "math-word-06",
    topic: "Math",
    subcategory: "Multi-Step Word Problems",
    difficulty: "medium",
    question: "Tom invests $2,000 in an account that earns simple interest. After 3 years, the account balance is $2,360. What is the annual simple interest rate?",
    choices: ["6%", "18%", "12%", "3%"],
    correctIndex: 0,
    explanation: "First find the interest earned: $2,360 - $2,000 = $360. Using the simple interest formula I = P x r x t, solve for r: 360 = 2000 x r x 3, so 360 = 6000r, giving r = 0.06, or 6%. The distractor 18% comes from dividing 360 by 2000 but forgetting to also divide by the 3 years."
  },
  {
    id: "math-word-07",
    topic: "Math",
    subcategory: "Multi-Step Word Problems",
    difficulty: "hard",
    question: "A rectangular room's length is 4 feet more than its width. If the room's area is 96 square feet, what is the width of the room?",
    choices: ["8 ft", "12 ft", "6 ft", "24 ft"],
    correctIndex: 0,
    explanation: "Let w be the width, so the length is w + 4. Since area = length x width, w(w + 4) = 96, which expands to w^2 + 4w - 96 = 0. This factors as (w - 8)(w + 12) = 0, giving w = 8 or w = -12; since a width cannot be negative, the width is 8 ft (and the length is 12 ft, which is the distractor if you mix up length and width)."
  },
  {
    id: "math-word-08",
    topic: "Math",
    subcategory: "Multi-Step Word Problems",
    difficulty: "hard",
    question: "One car rental company charges a flat fee of $45 plus $0.20 per mile. Another company charges a flat fee of $30 plus $0.25 per mile. For how many miles driven will the two companies charge the same total price?",
    choices: ["300 miles", "75 miles", "15 miles", "150 miles"],
    correctIndex: 0,
    explanation: "Set the two total-cost expressions equal: 45 + 0.20m = 30 + 0.25m, where m is the number of miles. Subtract 30 from both sides and subtract 0.20m from both sides: 15 = 0.05m. Dividing both sides by 0.05 gives m = 300 miles; checking, both companies charge 45 + 0.20(300) = $105 at that distance."
  }
];
