// Primary 6 (Grade 6, Middle Basic) — hand-authored lesson notes. Build: npm run lessons:build
export default [
  {
    query: 'Primary 6 Mathematics Decimals Percentages Ratios',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to multiply and divide decimals, calculate percentage increase and decrease, and solve problems on ratio and direct proportion.',
    rule: 'New value after an increase of r% = original × (100 + r)/100; after a decrease of r% = original × (100 − r)/100.',
    sections: [
      `• Decimal places: digits after the decimal point.
• Percentage increase: how much a value has gone up, as a percentage of the original.
• Percentage decrease: how much a value has gone down, as a percentage of the original.
• Ratio: a comparison of quantities, e.g. 3 : 5.
• Direct proportion: when one quantity doubles, the other doubles too (e.g. more items cost more money).`,
      `Example 1 (decimals): 2.4 × 0.3
• 24 × 3 = 72; there are 2 decimal places in total → 0.72.

Example 2 (decimals): 7.2 ÷ 0.4
• Multiply both by 10: 72 ÷ 4 = 18.

Example 3 (percentage increase): A school had 400 pupils. Enrolment increased by 15%.
• Increase = 15% of 400 = 60. New total = 460. (Or 400 × 115/100 = 460.)

Example 4 (percentage decrease): A ₦5,000 shirt is reduced by 20%.
• Discount = ₦1,000. New price = ₦4,000.

Example 5 (proportion): If 4 exercise books cost ₦800, how much do 7 cost?
• One book = 800 ÷ 4 = ₦200. Seven books = 7 × 200 = ₦1,400.`,
      `• Count total decimal places when multiplying decimals.
• Turn the divisor into a whole number before dividing decimals.
• Percentage change is always on the ORIGINAL value.
• Unitary method: find the value of ONE, then multiply.`,
      `Question 1: Calculate 0.6 × 0.05.
Solution: 6 × 5 = 30; 3 decimal places → 0.030 = 0.03.

Question 2: A price of ₦2,500 rises by 10%. Find the new price.
Solution: 10% of 2,500 = 250 → ₦2,750.

Question 3: 5 workers take 12 days to finish a job. If one worker works alone at the same rate, how many days?
Solution: Total work = 5 × 12 = 60 worker-days → 60 days (inverse proportion: fewer workers, more days).`,
    ],
    related: ['Geometry & Probability', 'Pre-Algebra', 'Profit & Loss'],
    quiz: [
      ['What is 1.5 × 0.4?', ['0.6', '6.0', '0.06', '60'], 0, '15 × 4 = 60; two decimal places → 0.60 = 0.6.', 'medium'],
      ['₦1,200 is increased by 25%. What is the new amount?', ['₦1,225', '₦1,500', '₦300', '₦1,250'], 1, '25% of 1,200 = 300; 1,200 + 300 = ₦1,500.', 'medium'],
      ['If 3 pens cost ₦450, what do 5 pens cost?', ['₦600', '₦750', '₦900', '₦150'], 1, 'One pen = ₦150; 5 × 150 = ₦750.', 'easy'],
    ],
  },
  {
    query: 'Primary 6 Mathematics Geometry Probability',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to find the area of composite shapes and triangles, calculate the volume of cubes, cuboids and cylinders, measure angles, find the average of a set of numbers, and calculate simple probability.',
    rule: 'Area of a triangle = ½ × base × height. Average = sum ÷ number of items. Probability = favourable outcomes ÷ total outcomes.',
    sections: [
      `• Composite shape: a shape made of two or more simple shapes.
• Area of triangle = ½ × base × height.
• Volume of cylinder = π × r² × h (use π = 22/7).
• Protractor: an instrument for measuring angles in degrees.
• Average (mean): the total divided by the number of items.
• Probability: how likely something is to happen, from 0 (impossible) to 1 (certain).`,
      `Example 1 (composite): An L-shape is made of a 6 m × 4 m rectangle and a 3 m × 2 m rectangle.
• Area = 24 + 6 = 30 m².

Example 2 (triangle): Base 10 cm, height 6 cm. Area = ½ × 10 × 6 = 30 cm².

Example 3 (cylinder): Radius 7 cm, height 10 cm.
• V = 22/7 × 7 × 7 × 10 = 22 × 7 × 10 = 1,540 cm³.

Example 4 (average): Scores 12, 15, 9, 14. Sum = 50. Average = 50 ÷ 4 = 12.5.

Example 5 (probability): A bag has 3 red and 5 blue balls. P(red) = 3/8.

Example 6 (die): P(rolling an even number) = 3/6 = 1/2 (2, 4 and 6).`,
      `• Split composite shapes into rectangles and triangles, then add.
• Remember the ½ in the triangle formula.
• Angles on a straight line add up to 180°; angles in a triangle add up to 180°.
• Probability is never more than 1.`,
      `Question 1: Find the area of a triangle with base 8 m and height 5 m.
Solution: ½ × 8 × 5 = 20 m².

Question 2: Find the average of 20, 25, 30, 25.
Solution: Sum 100 ÷ 4 = 25.

Question 3: A box has 2 green and 8 yellow pens. Find the probability of picking a green pen.
Solution: 2/10 = 1/5.`,
    ],
    related: ['Decimals & Percentages', 'Pre-Algebra', 'Volume'],
    quiz: [
      ['What is the area of a triangle with base 12 cm and height 5 cm?', ['60 cm²', '30 cm²', '17 cm²', '120 cm²'], 1, '½ × 12 × 5 = 30 cm².', 'medium'],
      ['What is the average of 4, 8 and 12?', ['6', '8', '12', '24'], 1, '(4 + 8 + 12) ÷ 3 = 24 ÷ 3 = 8.', 'easy'],
      ['A die is rolled. What is the probability of getting a 6?', ['1/2', '1/3', '1/6', '6'], 2, 'One favourable outcome out of six: 1/6.', 'medium'],
    ],
  },
  {
    query: 'Primary 6 Mathematics Algebra Open Sentences',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to use letters to stand for unknown numbers, write simple algebraic expressions from words, and solve simple open sentences (equations).',
    rule: 'Whatever you do to one side of an equation, do the same to the other side.',
    sections: [
      `• Algebra: using letters (like x or n) to stand for numbers.
• Variable: a letter that stands for an unknown number.
• Expression: a combination of numbers and letters, e.g. 3x + 2.
• Open sentence (equation): a statement with an unknown, e.g. x + 5 = 12.
• Solve: find the value of the unknown that makes the sentence true.`,
      `Writing expressions:
• "A number plus 7" → n + 7.
• "Three times a number" → 3n.
• "A number divided by 4, minus 2" → n/4 − 2.

Example 1: Solve x + 9 = 15.
• Subtract 9 from both sides: x = 15 − 9 = 6. Check: 6 + 9 = 15 ✓

Example 2: Solve 4y = 28.
• Divide both sides by 4: y = 7.

Example 3: Solve 3m − 5 = 16.
• Add 5: 3m = 21. Divide by 3: m = 7.

Example 4 (word problem): Amina thinks of a number, doubles it and adds 6 to get 20. Find the number.
• 2n + 6 = 20 → 2n = 14 → n = 7.`,
      `• Use opposite operations: + ↔ −, × ↔ ÷.
• 3x means 3 × x.
• Always check your answer by substituting it back.
• Turn word problems into equations step by step.`,
      `Question 1: Solve a − 8 = 12.
Solution: a = 20.

Question 2: Solve 5k + 3 = 38.
Solution: 5k = 35, k = 7.

Question 3: Write as an expression: "a number multiplied by 6, then 4 added".
Solution: 6n + 4.`,
    ],
    related: ['Decimals & Percentages', 'Geometry & Probability', 'Linear Equations'],
    quiz: [
      ['Solve: x + 12 = 20', ['8', '32', '12', '20'], 0, 'x = 20 − 12 = 8.', 'easy'],
      ['Solve: 6y = 42', ['36', '48', '7', '6'], 2, 'y = 42 ÷ 6 = 7.', 'easy'],
      ['Solve: 2n − 4 = 10', ['3', '7', '14', '12'], 1, '2n = 14, so n = 7.', 'medium'],
    ],
  },
  {
    query: 'Primary 6 English Speech Clauses Grammar',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to change sentences from direct to indirect speech, identify main and subordinate clauses, and use relative clauses with who, which, that and whose.',
    rule: 'In reported speech, move the tense one step back: "I am tired" → she said that she was tired.',
    sections: [
      `• Direct speech: the exact words spoken, inside quotation marks — Ada said, "I am hungry."
• Indirect (reported) speech: reporting what was said without quotation marks — Ada said that she was hungry.
• Clause: a group of words with a subject and a verb.
• Main clause: can stand alone as a sentence.
• Subordinate clause: cannot stand alone (because I was late…).
• Relative clause: gives more information about a noun, using who, whom, whose, which or that.`,
      `Changes in reported speech:
• Tense: is → was, are → were, will → would, can → could, has → had.
• Pronouns: I → he/she, my → his/her.
• Time words: today → that day, tomorrow → the next day, now → then.

Example 1: Tunde said, "I will come tomorrow." → Tunde said that he would come the next day.

Example 2: "Are you ready?" the teacher asked. → The teacher asked if we were ready.

Relative clauses:
• The boy who won the race is my cousin. (who → people)
• The book which I borrowed is interesting. (which → things)
• The girl whose bag was lost is crying. (whose → possession)

Example 3: Identify the clauses — "We stayed indoors because it was raining."
• Main: We stayed indoors. Subordinate: because it was raining.`,
      `• Remove quotation marks and add "that" in reported statements.
• Shift tenses back and change pronouns and time words.
• Use "who" for people and "which" for things.
• A complex sentence has a main clause and at least one subordinate clause.`,
      `Question 1: Change to reported speech: Mary said, "I can swim."
Solution: Mary said that she could swim.

Question 2: Fill in: "The woman ___ son won the prize is happy."
Solution: whose.

Question 3: Underline the subordinate clause: "I will call you when I get home."
Solution: when I get home.`,
    ],
    related: ['Essays & Summary', 'Tenses', 'Formal Letters'],
    quiz: [
      ['Change to reported speech: He said, "I am busy."', ['He said that he is busy.', 'He said that he was busy.', 'He said that I was busy.', 'He says he busy.'], 1, '"Am" shifts back to "was" and "I" becomes "he".', 'medium'],
      ['Choose the right word: "The man ___ fixed our car is a mechanic."', ['which', 'who', 'whose', 'what'], 1, 'Use "who" for people.', 'easy'],
      ['Which part of "She smiled because she passed" is the main clause?', ['because she passed', 'She smiled', 'she passed', 'because'], 1, '"She smiled" can stand alone as a sentence.', 'medium'],
    ],
  },
  {
    query: 'Primary 6 English Essays Comprehension Summary',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to plan and write persuasive and argumentative essays, summarise a passage in your own words, and answer comprehension questions accurately.',
    rule: 'Every essay needs an introduction, body paragraphs with one point each, and a conclusion.',
    sections: [
      `• Persuasive essay: tries to convince the reader to agree or act.
• Argumentative essay: presents both sides of an issue, then takes a position.
• Topic sentence: the first sentence of a paragraph that states its main point.
• Summary: a short version of a passage in your own words, keeping only the main points.
• Comprehension: understanding and answering questions about a passage.`,
      `Planning an argumentative essay — "Should mobile phones be allowed in primary schools?"
• Introduction: state the topic and your position.
• Body 1: points for (emergencies, learning apps).
• Body 2: points against (distraction, cheating, theft).
• Conclusion: restate your position — e.g. phones should be kept by teachers during lessons.

Persuasive language: "Surely…", "It is clear that…", "Imagine…", rhetorical questions.

Summary steps:
1. Read the passage twice.
2. Underline the main point of each paragraph.
3. Leave out examples and repetition.
4. Write the points in your own words and in full sentences.

Example: Original — "Trees give us shade, fruits, wood for building, and they also prevent erosion and clean the air we breathe." Summary — "Trees provide food, shade and wood, prevent erosion and purify the air."`,
      `• Plan before you write.
• One main idea per paragraph, starting with a topic sentence.
• Argumentative essays show both sides; persuasive essays push one side.
• Summaries are short, in your own words, without examples.`,
      `Question 1: What are the three main parts of an essay?
Solution: Introduction, body and conclusion.

Question 2: What should you leave out when summarising?
Solution: Examples, repetition and unnecessary details.

Question 3: What is a topic sentence?
Solution: The sentence that states the main idea of a paragraph, usually the first one.`,
    ],
    related: ['Advanced Grammar', 'Letter Writing', 'Speech Writing'],
    quiz: [
      ['Which essay presents both sides before taking a position?', ['Narrative', 'Argumentative', 'Descriptive', 'Informal letter'], 1, 'Argumentative essays weigh both sides.', 'easy'],
      ['A summary should…', ['Copy the passage', 'Include every example', 'Give main points in your own words', 'Be longer than the passage'], 2, 'Summaries keep only the main points, in your own words.', 'easy'],
      ['Where is the topic sentence usually found?', ['At the end of the essay', 'At the start of a paragraph', 'In the title', 'In the conclusion only'], 1, 'Topic sentences usually open a paragraph.', 'medium'],
    ],
  },
  {
    query: 'Primary 6 Basic Science Electricity Energy',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to build and explain a simple electric circuit, classify materials as conductors or insulators, describe energy conversions, and suggest ways to conserve energy and the environment.',
    rule: 'Current flows only in a closed (complete) circuit.',
    sections: [
      `• Electricity: a form of energy from the flow of electric charges.
• Circuit: a complete path for electricity — cell (battery), wires, switch and bulb.
• Conductor: a material that allows electricity to pass (copper, iron, aluminium).
• Insulator: a material that does not allow electricity to pass (plastic, rubber, wood, glass).
• Energy conversion: changing energy from one form to another.
• Conservation: using resources wisely so they last.`,
      `A simple circuit:
• Battery → wire → switch → bulb → wire back to battery.
• Switch ON (closed circuit): the bulb lights. Switch OFF (open circuit): no light.

Example 1: Why are electric wires covered with plastic? Plastic is an insulator, so it prevents electric shock.

Energy conversions:
• Solar panel: light → electrical.
• Electric iron: electrical → heat.
• Fan: electrical → movement (kinetic).
• Plants: light → chemical (food) by photosynthesis.

Example 2: What energy change happens in a torch? Chemical (battery) → electrical → light.

Conserving energy and the environment: switch off lights and fans when not in use, use energy-saving bulbs, plant trees, avoid bush burning, reuse and recycle materials.

Safety: never touch switches with wet hands; never insert objects into sockets.`,
      `• A circuit must be closed for current to flow.
• Metals conduct; plastic, rubber and wood insulate.
• Energy changes form — it is not lost.
• Saving energy saves money and protects the environment.`,
      `Question 1: Name the parts of a simple circuit.
Solution: A cell (battery), connecting wires, a switch and a bulb.

Question 2: Is rubber a conductor or an insulator?
Solution: An insulator.

Question 3: State the energy change in a solar panel.
Solution: Light energy → electrical energy.`,
    ],
    related: ['Forms of Energy', 'Computer Studies', 'Environmental Conservation'],
    quiz: [
      ['Which material is a good conductor of electricity?', ['Rubber', 'Copper', 'Plastic', 'Wood'], 1, 'Copper is a metal and conducts electricity well.', 'easy'],
      ['When the switch is open, the circuit is…', ['Complete', 'Broken (open), so the bulb is off', 'Short', 'Stronger'], 1, 'An open switch breaks the path, so current stops.', 'medium'],
      ['What energy change happens in an electric iron?', ['Heat to electrical', 'Electrical to heat', 'Light to sound', 'Chemical to light'], 1, 'The iron turns electrical energy into heat.', 'easy'],
    ],
  },
  {
    query: 'Primary 6 Computer Software Internet Safety',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to distinguish system software from application software, explain basic internet terms, search the web effectively, and follow rules for online safety and ethics.',
    rule: 'THINK before you post: is it True, Helpful, Inspiring, Necessary and Kind?',
    sections: [
      `• System software: runs the computer — operating systems (Windows, Android).
• Application software: helps users do tasks — word processors, spreadsheets, browsers, games.
• Internet: a worldwide network of connected computers.
• Web browser: software for viewing websites (Chrome, Firefox, Edge).
• Search engine: a website that finds information (Google, Bing).
• URL: a website address, e.g. https://www.example.com.
• Cyberbullying: using the internet to hurt or threaten others.`,
      `Using a search engine well:
• Use key words: "causes of erosion Nigeria" instead of a long question.
• Check the source: government, school and well-known organisations are more reliable.
• Compare information from more than one website.

Example 1: Is Microsoft Excel system or application software? Application software.

Online safety rules:
• Use strong passwords (mix letters, numbers and symbols) and never share them.
• Do not meet online "friends" in person.
• Do not click unknown links or download from unsafe sites.
• Report cyberbullying to a parent or teacher; do not reply.

Online ethics: do not copy other people's work without credit (plagiarism), respect others in comments, and only post photos of others with their permission.

Example 2: Which is a stronger password: "ada123" or "Ada#River2025!"? The second — longer and mixed characters.`,
      `• System software runs the computer; application software does user tasks.
• Browsers display websites; search engines find them.
• Strong, private passwords protect your accounts.
• Be kind and honest online; report bullying.`,
      `Question 1: Give two examples of application software.
Solution: Microsoft Word and a web browser (also Excel, PowerPoint).

Question 2: What is a URL?
Solution: The address of a website.

Question 3: What should you do if you are cyberbullied?
Solution: Don't reply; save the evidence and tell a parent or teacher.`,
    ],
    related: ['Operating Systems', 'Word Processing', 'Digital Safety'],
    quiz: [
      ['Which is system software?', ['Microsoft Word', 'Android', 'A game', 'Paint'], 1, 'Android is an operating system (system software).', 'easy'],
      ['Which is the strongest password?', ['12345', 'password', 'Tobi2010', 'Tb#9kL!2qR'], 3, 'It is long and mixes letters, numbers and symbols.', 'medium'],
      ['Copying someone else\'s work without credit is called…', ['Plagiarism', 'Browsing', 'Downloading', 'Typing'], 0, 'Plagiarism is presenting others\' work as your own.', 'easy'],
    ],
  },
  {
    query: 'Primary 6 Physical Education Fitness First Aid',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to state the rules of common ball games, measure basic physical fitness, and give simple first aid for cuts, nosebleeds, burns and sprains.',
    rule: 'First aid steps: stay calm, make the area safe, help the person, and call an adult or emergency services.',
    sections: [
      `• Ball games: football, basketball, volleyball, handball.
• Physical fitness: the ability of the body to work well — strength, endurance, speed, flexibility.
• First aid: the first help given to an injured person before a doctor arrives.
• First aid box: contains bandages, plasters, antiseptic, cotton wool, scissors and gloves.`,
      `Ball game basics:
• Football: 11 players a side; only the goalkeeper may handle the ball in the penalty area.
• Basketball: 5 players a side; dribble while moving; a shot from beyond the arc scores 3 points.
• Volleyball: 6 players a side; up to three touches before the ball goes over the net.

Fitness tests: sit-ups (strength), shuttle run (speed and agility), sit-and-reach (flexibility), 1 km run (endurance).

First aid:
• Cuts: wash with clean water, apply antiseptic, cover with a plaster.
• Nosebleed: sit up, lean forward, pinch the soft part of the nose for 10 minutes.
• Burns: cool under clean running water for at least 10 minutes; do not apply oil or toothpaste.
• Sprains (RICE): Rest, Ice, Compression, Elevation.

Example: Chika twists her ankle during a match. What should be done? Use RICE and tell the teacher.`,
      `• Know the number of players and key rules of each game.
• Fitness has many parts: strength, speed, endurance, flexibility.
• Never put oil or toothpaste on burns — use cool running water.
• RICE treats sprains.`,
      `Question 1: How many players are in a basketball team on court?
Solution: 5.

Question 2: How should a nosebleed be treated?
Solution: Sit up, lean forward and pinch the soft part of the nose.

Question 3: What does RICE stand for?
Solution: Rest, Ice, Compression, Elevation.`,
    ],
    related: ['Track & Field', 'Healthy Living', 'Safety'],
    quiz: [
      ['How many players per side in a football match?', ['5', '6', '11', '15'], 2, 'Football teams have 11 players on the pitch.', 'easy'],
      ['What should you put on a minor burn?', ['Oil', 'Toothpaste', 'Cool running water', 'Sand'], 2, 'Cool running water reduces damage and pain.', 'easy'],
      ['For a nosebleed you should…', ['Lie flat and tilt head back', 'Lean forward and pinch the nose', 'Run around', 'Blow hard'], 1, 'Leaning forward stops blood going down the throat.', 'medium'],
    ],
  },
  {
    query: 'Primary 6 Civic Education Security Rights',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to list fundamental human rights, explain ways to prevent crime, name Nigerian security agencies and their roles, and state constitutional obligations of citizens.',
    rule: 'Rights come with responsibilities: enjoy your rights without violating the rights of others.',
    sections: [
      `• Human rights: basic freedoms every person is entitled to.
• Fundamental rights in Nigeria's 1999 Constitution: right to life, dignity, personal liberty, fair hearing, privacy, freedom of thought and religion, expression, peaceful assembly, movement, and freedom from discrimination.
• Crime: an act that breaks the law and is punishable.
• Security agencies: organisations that protect lives and property.
• Constitution: the highest law of the country.`,
      `Security agencies and roles:
• Nigeria Police Force: maintains law and order, arrests offenders.
• Nigerian Army, Navy and Air Force: defend the country.
• Nigeria Security and Civil Defence Corps (NSCDC): protects public infrastructure.
• Federal Road Safety Corps (FRSC): road safety.
• NDLEA: fights illegal drugs.

Example 1: Which agency should you report a robbery to? The Nigeria Police Force.

Preventing crime: report suspicious activities, avoid bad company, keep doors locked, and support community watch groups. "If you see something, say something."

Constitutional obligations: respect the Constitution and national symbols, obey laws, pay taxes, help security agencies, protect public property.

Example 2: Ade is arrested and given no chance to defend himself. Which right is denied? The right to a fair hearing.`,
      `• Every person has rights to life, dignity and fair hearing.
• Different agencies handle defence, policing, roads and drugs.
• Report crime early; avoid bad company.
• Citizens must obey the Constitution and support security agencies.`,
      `Question 1: List three fundamental human rights.
Solution: Right to life, right to dignity, freedom of religion.

Question 2: Which agency fights illegal drugs in Nigeria?
Solution: NDLEA (National Drug Law Enforcement Agency).

Question 3: Give two ways to prevent crime.
Solution: Reporting suspicious activities and avoiding bad company.`,
    ],
    related: ['Arms of Government', 'Rule of Law', 'Road Safety'],
    quiz: [
      ['Which agency is responsible for road safety in Nigeria?', ['NDLEA', 'FRSC', 'NSCDC', 'Navy'], 1, 'The Federal Road Safety Corps manages road safety.', 'easy'],
      ['Being tried without a chance to defend yourself denies the right to…', ['Movement', 'Fair hearing', 'Religion', 'Privacy'], 1, 'Everyone has the right to be heard before judgement.', 'medium'],
      ['What is the highest law in Nigeria?', ['The Constitution', 'A bye-law', 'School rules', 'Police code'], 0, 'The Constitution is the supreme law.', 'easy'],
    ],
  },
  {
    query: 'Primary 6 Agriculture Pests Meal Planning',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to keep simple farm records, identify common crop pests and how to control them, apply consumer education when buying goods, and plan balanced meals for a family.',
    rule: 'Good records help farmers know whether they make a profit; a balanced diet includes every food class.',
    sections: [
      `• Farm records: written information about farm activities — inventory, sales, expenses, production.
• Pest: an animal that damages crops — locusts, weevils, stem borers, grasshoppers, rodents.
• Pest control: methods to reduce pests — chemical, biological, cultural, physical.
• Consumer: a person who buys goods and services.
• Meal planning: deciding in advance what meals to prepare, considering nutrition, budget and family needs.`,
      `Farm records:
• Sales record: what was sold, quantity and price.
• Expenditure record: money spent on seeds, fertiliser and labour.
• Profit = total sales − total expenses.

Example 1: A farmer spent ₦60,000 and sold maize for ₦95,000. Profit = ₦35,000.

Pest control methods:
• Cultural: crop rotation, early planting, clearing weeds.
• Physical/mechanical: hand-picking, traps.
• Chemical: insecticides (used with care and protective clothing).
• Biological: using natural enemies (e.g. ladybirds eat aphids).

Consumer education: check expiry dates, ask for receipts, compare prices, avoid fake products, know your right to complain.

Meal planning: plan breakfast, lunch and dinner; include carbohydrates, proteins, vitamins, fats and water; consider age (children and pregnant women need more protein) and the family budget.

Example 2: A balanced lunch — rice (carbohydrate), beans and fish (protein), vegetables (vitamins), palm oil (fat), and water.`,
      `• Records show profit or loss.
• Combine pest control methods; use chemicals safely.
• Always check expiry dates and keep receipts.
• Plan meals with all the food classes and within the budget.`,
      `Question 1: Name two crop pests.
Solution: Locusts and weevils (also stem borers, grasshoppers).

Question 2: What is biological pest control?
Solution: Using natural enemies of pests to reduce them.

Question 3: Give two things a wise consumer should check before buying.
Solution: The expiry date and the price (also quality and the receipt).`,
    ],
    related: ['Soil & Animal Husbandry', 'Food Nutrients', 'Farm Tools'],
    quiz: [
      ['Which is a crop pest?', ['Earthworm', 'Weevil', 'Bee', 'Butterfly'], 1, 'Weevils damage stored grains.', 'easy'],
      ['Using ladybirds to eat aphids is…', ['Chemical control', 'Biological control', 'Cultural control', 'Irrigation'], 1, 'Using natural enemies is biological control.', 'medium'],
      ['A farmer spent ₦40,000 and sold produce for ₦70,000. What is the profit?', ['₦110,000', '₦30,000', '₦40,000', '₦70,000'], 1, '70,000 − 40,000 = ₦30,000.', 'easy'],
    ],
  },
  {
    query: 'Primary 6 Creative Arts Perspective Staging',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to draw objects in one-point perspective, describe parts of a stage and theatre roles, write a simple melody, and explain the importance of preserving cultural heritage.',
    rule: 'In perspective, lines going into the distance meet at the vanishing point on the horizon line.',
    sections: [
      `• Perspective drawing: drawing objects so they look three-dimensional and far away.
• Horizon line: where the sky seems to meet the land, at eye level.
• Vanishing point: the point on the horizon where parallel lines seem to meet.
• Stage: the area where actors perform. Upstage = back; downstage = front.
• Director: guides the actors. Playwright: writes the play. Props: objects used by actors.
• Cultural heritage: traditions, festivals, art and monuments passed down to us.`,
      `One-point perspective (a road):
1. Draw the horizon line and mark a vanishing point.
2. Draw the road's edges as two lines meeting at the vanishing point.
3. Trees near you are tall; trees far away are small.

Example 1: Why do railway tracks seem to meet in the distance? Because of perspective — parallel lines appear to converge at the vanishing point.

Theatre staging: stage directions are given from the actor's view (stage left = actor's left). Lighting, costume and set design help tell the story.

Music composition basics: use the notes d r m f s l t d'; start and end your melody on doh; keep a steady time signature such as 4/4 (four crotchet beats per bar).

Cultural heritage in Nigeria: Osun-Osogbo Sacred Grove and Sukur Cultural Landscape (UNESCO World Heritage Sites), Argungu Fishing Festival, Durbar festivals, and the Nok terracotta sculptures.`,
      `• Distant objects look smaller; lines meet at the vanishing point.
• Upstage is the back of the stage; downstage is the front.
• A melody that ends on doh sounds complete.
• Protect heritage sites and keep festivals alive.`,
      `Question 1: What is a vanishing point?
Solution: The point on the horizon where parallel lines appear to meet.

Question 2: Who writes a play?
Solution: The playwright.

Question 3: Name one UNESCO World Heritage Site in Nigeria.
Solution: Osun-Osogbo Sacred Grove (or Sukur Cultural Landscape).`,
    ],
    related: ['Craft & Motif Design', 'Musical Notes', 'Traditional Dances'],
    quiz: [
      ['In perspective drawing, parallel lines appear to meet at the…', ['Horizon line', 'Vanishing point', 'Stage', 'Border'], 1, 'They converge at the vanishing point.', 'medium'],
      ['The back of the stage is called…', ['Downstage', 'Upstage', 'Backstage left', 'Centre'], 1, 'Upstage is the part farthest from the audience.', 'medium'],
      ['Which is a famous Nigerian festival?', ['Argungu Fishing Festival', 'Carnival of Rio', 'Oktoberfest', 'Diwali'], 0, 'The Argungu Fishing Festival is held in Kebbi State.', 'easy'],
    ],
  },
];
