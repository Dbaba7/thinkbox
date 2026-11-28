// JSS 3 (Grade 9, Upper Basic) — hand-authored lesson notes. Build: npm run lessons:build
export default [
  {
    query: 'JSS 3 Mathematics Simultaneous Quadratic Variation',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to solve simultaneous linear equations by elimination and substitution, solve quadratic equations by factorisation, and solve problems on direct and inverse variation.',
    rule: 'If ab = 0 then a = 0 or b = 0. Direct variation: y = kx. Inverse variation: y = k/x.',
    sections: [
      `• Simultaneous equations: two equations with two unknowns solved together.
• Elimination: add or subtract equations to remove one unknown.
• Substitution: make one unknown the subject and substitute.
• Quadratic equation: highest power of x is 2, e.g. x² − 5x + 6 = 0.
• Direct variation: as x increases, y increases in proportion (y = kx).
• Inverse variation: as x increases, y decreases (y = k/x).
• k: the constant of variation.`,
      `Example 1 (elimination): x + y = 10 and x − y = 4.
• Add: 2x = 14 → x = 7; then y = 3.

Example 2 (substitution): y = 2x + 1 and 3x + y = 16.
• 3x + 2x + 1 = 16 → 5x = 15 → x = 3; y = 7.

Example 3 (quadratic): x² − 5x + 6 = 0.
• Factors of 6 that add to −5: −2 and −3 → (x − 2)(x − 3) = 0 → x = 2 or x = 3.

Example 4: x² − 9 = 0 → (x − 3)(x + 3) = 0 → x = ±3.

Example 5 (direct): y varies directly as x, and y = 12 when x = 3. Find y when x = 5.
• k = 12/3 = 4 → y = 4 × 5 = 20.

Example 6 (inverse): 6 men take 10 days to build a wall. How long would 12 men take?
• Days = k/men; k = 60 → 60/12 = 5 days.`,
      `• Make the coefficients of one unknown equal before eliminating.
• Set a quadratic equal to zero before factorising.
• A quadratic usually has two solutions.
• Find k first, then use it.`,
      `Question 1: Solve 2x + y = 11 and x + y = 7.
Solution: Subtract: x = 4; y = 3.

Question 2: Solve x² + 3x − 10 = 0.
Solution: (x + 5)(x − 2) = 0 → x = −5 or 2.

Question 3: y varies inversely as x; y = 8 when x = 3. Find y when x = 6.
Solution: k = 24 → y = 24/6 = 4.`,
    ],
    related: ['Trigonometry & Finance', 'Factorization', 'Linear Equations'],
    quiz: [
      ['Solve: x + y = 9 and x − y = 3', ['x = 6, y = 3', 'x = 3, y = 6', 'x = 5, y = 4', 'x = 12, y = −3'], 0, 'Adding gives 2x = 12, x = 6; then y = 3.', 'medium'],
      ['Solve: x² − 7x + 12 = 0', ['x = 3 or 4', 'x = −3 or −4', 'x = 2 or 6', 'x = 1 or 12'], 0, '(x − 3)(x − 4) = 0.', 'medium'],
      ['y = kx and y = 15 when x = 5. Find k.', ['75', '10', '3', '1/3'], 2, 'k = 15/5 = 3.', 'easy'],
    ],
  },
  {
    query: 'JSS 3 Mathematics Trigonometry Circle Geometry Compound Interest',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to use sine, cosine and tangent in right-angled triangles, apply basic circle facts, calculate simple and compound interest, and find the mean, median and mode of data.',
    rule: 'SOH CAH TOA: sin = Opposite/Hypotenuse, cos = Adjacent/Hypotenuse, tan = Opposite/Adjacent. Compound amount A = P(1 + r/100)ⁿ.',
    sections: [
      `• Opposite: side facing the angle. Adjacent: side next to the angle (not the hypotenuse).
• Circle parts: radius, diameter (2r), chord, arc, sector, tangent.
• Angle in a semicircle = 90°; angle at the centre = twice the angle at the circumference.
• Simple interest: I = PRT/100. Compound interest: interest is added to the principal each year.
• Mean = sum ÷ number. Median = middle value when arranged. Mode = most frequent value.`,
      `Example 1: In a right triangle, the angle is 30° and the hypotenuse is 10 cm. Find the opposite side.
• sin 30° = 0.5 → opposite = 10 × 0.5 = 5 cm.

Example 2: Opposite = 4, adjacent = 4. tan θ = 1 → θ = 45°.

Example 3 (circle): The angle at the circumference is 35°. The angle at the centre on the same arc = 70°.

Example 4 (simple interest): ₦20,000 at 5% for 3 years: I = 20,000 × 5 × 3 / 100 = ₦3,000.

Example 5 (compound interest): ₦10,000 at 10% for 2 years.
• Year 1: 10,000 + 1,000 = 11,000. Year 2: 11,000 + 1,100 = 12,100. CI = ₦2,100.
• Check: 10,000 × 1.1² = 12,100 ✓

Example 6 (statistics): 3, 7, 7, 8, 10. Mean = 35/5 = 7; median = 7; mode = 7.`,
      `• Label opposite, adjacent and hypotenuse before choosing a ratio.
• Compound interest earns "interest on interest" and grows faster than simple interest.
• Arrange data in order before finding the median.
• The angle in a semicircle is always 90°.`,
      `Question 1: cos 60° = 0.5. The hypotenuse is 12 cm. Find the adjacent side.
Solution: 12 × 0.5 = 6 cm.

Question 2: Find the compound interest on ₦5,000 at 20% for 2 years.
Solution: 5,000 × 1.2² = 7,200 → CI = ₦2,200.

Question 3: Find the median of 9, 2, 6, 4, 7.
Solution: Arranged: 2, 4, 6, 7, 9 → median = 6.`,
    ],
    related: ['Simultaneous & Quadratic Equations', 'Pythagoras', 'Statistics'],
    quiz: [
      ['Which ratio is Opposite/Hypotenuse?', ['Sine', 'Cosine', 'Tangent', 'Secant'], 0, 'SOH: sin = O/H.', 'easy'],
      ['₦1,000 at 10% compound interest for 2 years amounts to…', ['₦1,200', '₦1,210', '₦1,100', '₦1,020'], 1, '1,000 × 1.1² = ₦1,210.', 'medium'],
      ['What is the mode of 2, 4, 4, 5, 6, 4, 7?', ['4', '5', '6', '7'], 0, '4 appears most often (three times).', 'easy'],
    ],
  },
  {
    query: 'JSS 3 Basic Science Genetics Petrochemicals Magnetism',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to explain heredity and simple genetic crosses, describe crude oil refining and petrochemical products, compare metals and non-metals, and explain basic properties of light, sound, magnetism and electric circuits.',
    rule: 'Like poles repel, unlike poles attract. In a series circuit there is one path for current; in a parallel circuit there are several paths.',
    sections: [
      `• Heredity: passing traits from parents to offspring through genes.
• Gene: a unit of inheritance on a chromosome. Dominant traits show over recessive ones.
• Crude oil (petroleum): a mixture of hydrocarbons separated by fractional distillation.
• Petrochemicals: products made from petroleum — plastics, fertilisers, detergents, synthetic fibres.
• Metals: shiny, conduct heat and electricity, malleable. Non-metals: dull, poor conductors (except graphite), brittle.
• Magnetism: the force exerted by magnets, which attract iron, nickel and cobalt.`,
      `Genetic cross: in tall (T) × short (t) pea plants, TT × tt gives all Tt (tall). Crossing Tt × Tt gives TT : Tt : tt = 1 : 2 : 1, so 3 tall : 1 short.

Crude oil refining in Nigeria: refineries at Port Harcourt, Warri and Kaduna, and the Dangote Refinery in Lagos. Fractions: refinery gas (cooking gas, LPG), petrol, kerosene, diesel, lubricating oil, bitumen (roads).

Example 1: Which fraction is used to surface roads? Bitumen.

Light and sound: light travels in straight lines and reflects (mirrors) and refracts (bends in water). Sound needs a medium and travels faster in solids than in air.

Magnetism: magnets have N and S poles; a compass needle points north; electromagnets are used in electric bells and cranes.

Circuits: in series, the same current flows through all bulbs, and if one bulb blows, all go out. In parallel, each bulb has its own path, so the others stay on (house wiring).

Example 2: Why is house wiring done in parallel? So each appliance works independently.`,
      `• Genes carry traits; dominant hides recessive.
• Fractional distillation separates crude oil.
• Metals conduct; non-metals mostly insulate.
• Like poles repel; homes use parallel circuits.`,
      `Question 1: What ratio of tall to short plants results from Tt × Tt?
Solution: 3 tall : 1 short.

Question 2: Give two petrochemical products.
Solution: Plastics and fertilisers (also detergents, synthetic fibres).

Question 3: What happens when two north poles are brought together?
Solution: They repel each other.`,
    ],
    related: ['Periodic Table & Energy', 'Biology: Genetics', 'Electricity'],
    quiz: [
      ['Two unlike magnetic poles will…', ['Repel', 'Attract', 'Do nothing', 'Melt'], 1, 'Unlike poles attract.', 'easy'],
      ['Crude oil is separated by…', ['Filtration', 'Fractional distillation', 'Evaporation only', 'Magnetism'], 1, 'Fractional distillation separates fractions by boiling point.', 'medium'],
      ['In which circuit do other bulbs stay on if one blows?', ['Series', 'Parallel', 'Open', 'Broken'], 1, 'Parallel circuits have separate paths.', 'medium'],
    ],
  },
  {
    query: 'JSS 3 Basic Technology Mechanisms Building Construction',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to describe common machine tools, explain mechanisms such as gears, belts and cams, outline the stages of building construction, and state the importance of maintenance.',
    rule: 'Gear ratio = teeth on driven gear ÷ teeth on driver gear. A small gear driving a large one gives slower speed but more turning force.',
    sections: [
      `• Machine tools: powered tools for shaping materials — lathe, drilling machine, grinding machine.
• Mechanism: a device that changes motion or force.
• Gears: toothed wheels that transmit rotary motion.
• Belt and pulley: transmits motion between shafts with a belt (e.g. in grinding machines).
• Cam and follower: changes rotary motion into reciprocating (up-and-down) motion, e.g. in car engines.
• Maintenance: regular care to keep machines and buildings working well.`,
      `Example 1 (gears): A driver gear with 20 teeth turns a driven gear with 60 teeth.
• Gear ratio = 60/20 = 3 : 1. The driven gear turns 3 times slower.

Example 2: If the driver turns at 90 rpm, the driven gear turns at 90 ÷ 3 = 30 rpm.

Types of motion: rotary (wheel), linear (straight line), reciprocating (back and forth), oscillating (swinging).

Stages of building construction:
1. Site clearing and setting out.
2. Foundation (excavation and concrete).
3. Walls (block work, damp-proof course).
4. Lintels and roofing.
5. Finishing: plastering, flooring, painting, electrical and plumbing.

Types of maintenance: preventive (scheduled, e.g. oiling machines), corrective (repairing faults), and predictive (based on condition checks).

Example 3: Why is a damp-proof course (DPC) laid in walls? To stop moisture rising from the ground into the walls.`,
      `• Larger driven gear = slower speed and more force.
• Cams change rotary into reciprocating motion.
• Foundation first, finishing last.
• Preventive maintenance reduces breakdowns and costs.`,
      `Question 1: A 15-tooth driver drives a 45-tooth gear. Find the gear ratio.
Solution: 45/15 = 3 : 1.

Question 2: Name two machine tools.
Solution: Lathe and drilling machine.

Question 3: What does a cam do?
Solution: Changes rotary motion into reciprocating (up-and-down) motion.`,
    ],
    related: ['Projections & Timber', 'Simple Machines', 'Electricity Transmission'],
    quiz: [
      ['A 10-tooth gear drives a 40-tooth gear. What is the gear ratio?', ['1 : 4', '4 : 1', '10 : 1', '1 : 10'], 1, '40 ÷ 10 = 4, so the ratio is 4 : 1.', 'medium'],
      ['Which mechanism changes rotary motion into reciprocating motion?', ['Gear', 'Cam and follower', 'Belt', 'Lever'], 1, 'A cam pushes the follower up and down.', 'medium'],
      ['Which stage comes first in building construction?', ['Roofing', 'Painting', 'Site clearing and setting out', 'Plumbing'], 2, 'The site must be cleared and set out first.', 'easy'],
    ],
  },
  {
    query: 'JSS 3 ICT Algorithms Programming Spreadsheets',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to write simple algorithms, draw flowcharts with standard symbols, write a short program in a beginner language, use spreadsheet formulas, and explain basic database concepts.',
    rule: 'Algorithm first, code second: Input → Process → Output.',
    sections: [
      `• Algorithm: a step-by-step set of instructions to solve a problem.
• Flowchart: a diagram of an algorithm using standard symbols.
• Program: an algorithm written in a programming language (Python, BASIC, Scratch).
• Spreadsheet: software for calculations in rows and columns (Excel, Google Sheets). A cell is named by its column and row, e.g. B3.
• Database: an organised collection of related data. Record = a row; field = a column.`,
      `Flowchart symbols: oval (Start/Stop), parallelogram (Input/Output), rectangle (Process), diamond (Decision), arrows (flow).

Example 1 (algorithm — average of two numbers):
1. Start. 2. Input A and B. 3. Sum = A + B. 4. Average = Sum / 2. 5. Output Average. 6. Stop.

Example 2 (Python):
  a = float(input("First number: "))
  b = float(input("Second number: "))
  print("Average is", (a + b) / 2)

Example 3 (decision): IF score >= 50 THEN print "Pass" ELSE print "Fail".

Spreadsheet formulas (always start with =):
• =SUM(B2:B10) adds a range.  • =AVERAGE(C2:C5).  • =MAX(), =MIN().  • =B2*C2 multiplies two cells.

Example 4: Cells A1 = 20 and A2 = 30. What does =A1+A2 show? 50.

Database: a school database has a Students table with fields Name, Class, Age; each student is one record. A primary key (e.g. Admission Number) uniquely identifies each record.`,
      `• Flowcharts: oval, parallelogram, rectangle, diamond.
• Programs follow input–process–output.
• Spreadsheet formulas begin with "=".
• In a database, records are rows and fields are columns.`,
      `Question 1: Which flowchart symbol is used for a decision?
Solution: A diamond.

Question 2: Write a spreadsheet formula to add cells D1 to D8.
Solution: =SUM(D1:D8).

Question 3: What is a primary key?
Solution: A field that uniquely identifies each record (e.g. admission number).`,
    ],
    related: ['Word Processing & Internet', 'Database Systems', 'Computer Networks'],
    quiz: [
      ['Which flowchart symbol shows a process?', ['Oval', 'Diamond', 'Rectangle', 'Parallelogram'], 2, 'Rectangles show processing steps.', 'easy'],
      ['Which formula finds the average of A1 to A5?', ['=SUM(A1:A5)', '=AVERAGE(A1:A5)', 'AVERAGE A1-A5', '=MEAN(A1+A5)'], 1, '=AVERAGE(A1:A5) calculates the mean.', 'medium'],
      ['In a database table, a row is called a…', ['Field', 'Record', 'Key', 'Formula'], 1, 'Each row is a record; columns are fields.', 'medium'],
    ],
  },
  {
    query: 'JSS 3 Business Studies Trial Balance Final Accounts',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to prepare a trial balance, draw up the trading and profit and loss account and balance sheet of a sole trader, use appropriate business communication, and describe careers in commerce.',
    rule: 'Gross profit = Net sales − Cost of goods sold. Net profit = Gross profit − Expenses. Assets = Capital + Liabilities.',
    sections: [
      `• Trial balance: a list of all ledger balances; total debits should equal total credits.
• Trading account: finds gross profit.
• Profit and loss account: finds net profit after expenses.
• Balance sheet: shows assets, liabilities and capital on a date.
• Cost of goods sold (COGS) = opening stock + purchases − closing stock.
• Business communication: letters, memos, emails, reports, phone calls.`,
      `Example: Ada Stores, year ended 31 December.
• Sales ₦500,000; opening stock ₦40,000; purchases ₦300,000; closing stock ₦60,000; expenses ₦80,000.
• COGS = 40,000 + 300,000 − 60,000 = ₦280,000.
• Gross profit = 500,000 − 280,000 = ₦220,000.
• Net profit = 220,000 − 80,000 = ₦140,000.

Trial balance rule: debit balances (assets, expenses, purchases, drawings) and credit balances (capital, liabilities, sales, income) must total the same.

Balance sheet: fixed assets (buildings, equipment) + current assets (stock, debtors, cash) = capital + net profit − drawings + liabilities.

Business communication: be clear, concise, courteous and correct; a memo is used for internal communication.

Careers in commerce: accountant, banker, insurance broker, marketer, auditor, customs officer, entrepreneur.`,
      `• If the trial balance does not agree, look for errors.
• Gross profit before expenses; net profit after expenses.
• Assets = Capital + Liabilities.
• Memos are internal; letters are usually external.`,
      `Question 1: Opening stock ₦10,000, purchases ₦50,000, closing stock ₦15,000. Find COGS.
Solution: 10,000 + 50,000 − 15,000 = ₦45,000.

Question 2: Gross profit ₦90,000; expenses ₦35,000. Find net profit.
Solution: ₦55,000.

Question 3: Name two careers in commerce.
Solution: Banker and accountant (also insurance broker, marketer).`,
    ],
    related: ['Bookkeeping & Ledgers', 'Financial Accounting', 'Entrepreneurship'],
    quiz: [
      ['Net sales ₦200,000 and COGS ₦120,000. Gross profit is…', ['₦80,000', '₦320,000', '₦120,000', '₦200,000'], 0, '200,000 − 120,000 = ₦80,000.', 'easy'],
      ['In a trial balance, sales is a…', ['Debit balance', 'Credit balance', 'Asset', 'Expense'], 1, 'Sales (income) is a credit balance.', 'medium'],
      ['Which document is used for internal communication?', ['Invoice', 'Memo', 'Receipt', 'Cheque'], 1, 'Memos are internal messages.', 'easy'],
    ],
  },
  {
    query: 'JSS 3 English Argumentative Essays Literature Summary',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to write argumentative essays and formal speeches, analyse prose, poetry and drama using literary terms, and write accurate summaries in the number of sentences required.',
    rule: 'In summary questions, write exactly the number of points asked for, one sentence per point, in your own words.',
    sections: [
      `• Argumentative essay: takes a clear stand, supported by reasons and examples, and answers the opposing view.
• Speech: written to be delivered to an audience — greets the audience and uses direct address.
• Prose: stories in sentences and paragraphs (novels, short stories).
• Poetry: language in lines and stanzas using rhythm and imagery.
• Drama: written to be performed, with characters, dialogue and stage directions.
• Literary devices: simile, metaphor, personification, alliteration, hyperbole, irony.`,
      `Speech format — "Debate: Social Media Does More Harm Than Good":
• Salutation: "The Chairman, panel of judges, accurate timekeeper, co-debaters, ladies and gentlemen…"
• Introduction: "I am here to support the motion that…"
• Body: three strong points with examples.
• Conclusion: restate the stand; "Thank you for listening."

Literary analysis: theme (main idea), setting (time and place), characterisation, plot, point of view, diction and imagery.

Example 1: "Peter Piper picked a peck of pickled peppers" — alliteration (repeated p sound).
Example 2: "I have told you a million times" — hyperbole (exaggeration).

Summary technique (WAEC style):
• Read the question to know what points to find (e.g. "in four sentences, the benefits of trees").
• Locate each point; ignore examples and repetition.
• Write one complete sentence per point in your own words.`,
      `• Argumentative = one clear position defended well.
• Speeches use salutations and direct address.
• Theme, setting, character and plot are key to literary analysis.
• Summaries: exact number of points, own words, full sentences.`,
      `Question 1: Identify the device: "The wind howled in anger."
Solution: Personification.

Question 2: How should a debate speech begin?
Solution: With a salutation to the chairman, judges, timekeeper and audience.

Question 3: What should you leave out when summarising?
Solution: Examples, illustrations and repetition.`,
    ],
    related: ['Passive Voice & Formal Letters', 'Comprehension', 'Oral English'],
    quiz: [
      ['"Busy bees buzz" is an example of…', ['Simile', 'Alliteration', 'Irony', 'Metaphor'], 1, 'Repeated initial b sounds = alliteration.', 'easy'],
      ['The main idea of a literary work is its…', ['Setting', 'Plot', 'Theme', 'Diction'], 2, 'The theme is the central idea.', 'easy'],
      ['In a summary answer you should…', ['Copy whole sentences', 'Include examples', 'Write the required points in your own words', 'Write a title only'], 2, 'Summaries use your own words for the main points.', 'medium'],
    ],
  },
  {
    query: 'JSS 3 Social Studies Governance International Relations',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to compare unitary and federal systems of government, explain the levels of government in Nigeria, describe Nigeria\'s international relations, and discuss economic development and social issues.',
    rule: 'Nigeria is a federation with three tiers of government: federal, state and local.',
    sections: [
      `• Unitary government: power is concentrated in the central government (e.g. the United Kingdom).
• Federal government: power is shared between central and state governments (Nigeria, USA).
• Tiers of government in Nigeria: federal, 36 states (plus the FCT), and 774 local government areas.
• International relations: how countries interact — diplomacy, trade, treaties.
• Economic development: improvement in living standards — jobs, infrastructure, education, health.
• Social issues: problems affecting society — unemployment, corruption, drug abuse, cultism.`,
      `Functions of each tier:
• Federal: defence, foreign affairs, currency, immigration.
• State: secondary education, state roads, health services.
• Local: markets, primary health care, birth and death registration, motor parks.

Example 1: Which tier issues the national currency? The federal government (through the Central Bank of Nigeria).

Nigeria in international organisations: United Nations (UN, 1960), African Union (AU — formerly the OAU, founded 1963), Economic Community of West African States (ECOWAS — founded 1975 in Lagos), and the Commonwealth.

Example 2: Which organisation promotes economic integration in West Africa? ECOWAS.

Development challenges: poor infrastructure, corruption, insecurity. Solutions: good governance, investment in education and power, diversification beyond oil.

Social issues: unemployment (address with skills training and entrepreneurship), corruption (transparency and anti-graft agencies such as the EFCC and ICPC).`,
      `• Federal = shared power; unitary = central power.
• Federal, state and local tiers have different functions.
• Nigeria belongs to the UN, AU, ECOWAS and the Commonwealth.
• Development needs good governance and investment in people.`,
      `Question 1: Name the three tiers of government in Nigeria.
Solution: Federal, state and local government.

Question 2: In which city and year was ECOWAS founded?
Solution: Lagos, 1975.

Question 3: Name two anti-corruption agencies in Nigeria.
Solution: EFCC and ICPC.`,
    ],
    related: ['Rule of Law & Rights', 'Citizenship & History', 'Government'],
    quiz: [
      ['Nigeria operates which system of government?', ['Unitary', 'Federal', 'Monarchy', 'Confederal'], 1, 'Power is shared between federal, state and local tiers.', 'easy'],
      ['How many local government areas does Nigeria have?', ['36', '374', '774', '1,000'], 2, 'Nigeria has 774 LGAs.', 'medium'],
      ['ECOWAS was founded in…', ['1960', '1963', '1975', '1999'], 2, 'ECOWAS was founded in Lagos in 1975.', 'medium'],
    ],
  },
];
