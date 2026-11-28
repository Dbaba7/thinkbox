// JSS 1 (Grade 7, Upper Basic) — hand-authored lesson notes. Build: npm run lessons:build
export default [
  {
    query: 'JSS 1 Mathematics Algebra Linear Equations',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to simplify algebraic expressions by collecting like terms, substitute values into expressions, and solve simple linear equations including those with brackets.',
    rule: 'Only like terms can be added or subtracted (3x + 2x = 5x, but 3x + 2y stays as it is). Balance the equation: same operation on both sides.',
    sections: [
      `• Term: a number, letter or product of both (5, x, 3y, 4ab).
• Like terms: terms with exactly the same letters and powers (2x and 7x; 3ab and −ab).
• Coefficient: the number in front of a letter (in 6x the coefficient is 6).
• Expression: a collection of terms (4x + 3y − 2).
• Linear equation: an equation where the highest power of the unknown is 1 (2x + 3 = 11).
• Substitution: replacing letters with numbers.`,
      `Example 1 (simplify): 5a + 3b − 2a + 4b = (5a − 2a) + (3b + 4b) = 3a + 7b.

Example 2 (expand): 3(2x − 5) = 6x − 15.

Example 3 (substitute): If x = 2 and y = −3, find 4x − 2y.
• 4(2) − 2(−3) = 8 + 6 = 14.

Example 4 (solve): 5x − 7 = 18
• Add 7: 5x = 25. Divide by 5: x = 5. Check: 5(5) − 7 = 18 ✓

Example 5 (brackets): 3(x + 2) = 2x + 11
• 3x + 6 = 2x + 11 → 3x − 2x = 11 − 6 → x = 5.

Example 6 (word problem): The sum of a number and twice the number is 36. Find it.
• x + 2x = 36 → 3x = 36 → x = 12.`,
      `• Collect like terms; keep the sign in front of each term.
• Expand brackets before collecting terms.
• Move letter terms to one side and numbers to the other, changing the sign when moving across.
• Always check by substituting your answer.`,
      `Question 1: Simplify 7p − 3q + 2p + 5q.
Solution: 9p + 2q.

Question 2: Solve 4(x − 3) = 20.
Solution: 4x − 12 = 20 → 4x = 32 → x = 8.

Question 3: Solve 7y + 4 = 3y + 24.
Solution: 4y = 20 → y = 5.`,
    ],
    related: ['Geometry & Statistics', 'Directed Numbers', 'Factorization'],
    quiz: [
      ['Simplify: 6m + 2n − 4m + n', ['2m + 3n', '10m + 3n', '2m + n', '2m − 3n'], 0, '6m − 4m = 2m; 2n + n = 3n.', 'easy'],
      ['Solve: 3x + 5 = 26', ['x = 9', 'x = 7', 'x = 21', 'x = 31/3'], 1, '3x = 21, so x = 7.', 'medium'],
      ['Solve: 2(x + 4) = x + 15', ['x = 7', 'x = 11', 'x = 19', 'x = 4'], 0, '2x + 8 = x + 15 → x = 7.', 'hard'],
    ],
  },
  {
    query: 'JSS 1 Mathematics Geometry Statistics',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to calculate the perimeter and area of plane shapes, find unknown angles using angle facts and parallel lines, and collect and present data in tables, bar charts and pictograms.',
    rule: 'Angles in a triangle sum to 180°; angles on a straight line sum to 180°; angles at a point sum to 360°. With parallel lines, alternate angles are equal and corresponding angles are equal.',
    sections: [
      `• Perimeter: total length around a shape. Area: space inside it.
• Area formulas: rectangle l × b; triangle ½bh; parallelogram bh; trapezium ½(a + b)h; circle πr².
• Vertically opposite angles: equal.
• Alternate angles (Z-shape) and corresponding angles (F-shape) on parallel lines: equal.
• Co-interior angles (C-shape): add up to 180°.
• Frequency table: shows how often each value occurs.`,
      `Example 1 (trapezium): Parallel sides 8 cm and 12 cm, height 5 cm.
• Area = ½(8 + 12) × 5 = 50 cm².

Example 2 (circle): Radius 7 cm, π = 22/7.
• Circumference = 2πr = 44 cm. Area = πr² = 154 cm².

Example 3 (triangle angles): Two angles are 48° and 75°. Third = 180 − 48 − 75 = 57°.

Example 4 (parallel lines): A line crosses two parallel lines making an angle of 65°. The alternate angle is 65°, and the co-interior angle is 180 − 65 = 115°.

Example 5 (data): Shoe sizes of 10 pupils: 4, 5, 5, 6, 4, 5, 7, 6, 5, 4.
• Frequency: size 4 → 3, size 5 → 4, size 6 → 2, size 7 → 1. Most common (mode) = 5.
• Present as a bar chart or a pictogram (one symbol = 1 pupil).`,
      `• Perimeter in units; area in square units.
• Use 180° and 360° angle facts to find missing angles.
• Z = alternate (equal), F = corresponding (equal), C = co-interior (sum 180°).
• Tables, bar charts and pictograms all need titles and keys.`,
      `Question 1: Find the area of a parallelogram with base 9 cm and height 4 cm.
Solution: 9 × 4 = 36 cm².

Question 2: Angles at a point are 110°, 95°, 70° and x. Find x.
Solution: 360 − 275 = 85°.

Question 3: A co-interior angle is 72°. Find its partner.
Solution: 180 − 72 = 108°.`,
    ],
    related: ['Algebra & Equations', 'Pythagoras', 'Pie Charts'],
    quiz: [
      ['Two angles of a triangle are 60° and 70°. What is the third?', ['40°', '50°', '60°', '130°'], 1, '180 − 60 − 70 = 50°.', 'easy'],
      ['Alternate angles on parallel lines are…', ['Equal', 'Add up to 90°', 'Add up to 180°', 'Always 45°'], 0, 'Alternate (Z) angles are equal.', 'medium'],
      ['Find the area of a circle with radius 14 cm (π = 22/7).', ['88 cm²', '308 cm²', '616 cm²', '154 cm²'], 2, '22/7 × 14 × 14 = 616 cm².', 'hard'],
    ],
  },
  {
    query: 'JSS 1 Basic Technology Hand Tools Sketching',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to state workshop safety rules, describe the properties and uses of wood, metals and plastics, identify common hand tools, and make freehand sketches of simple objects.',
    rule: 'Safety first: wear protective clothing, use the right tool for the job, and report every accident.',
    sections: [
      `• Workshop: a place where things are made or repaired.
• Hardwood: from broad-leaved trees, strong and durable — iroko, mahogany, obeche (a light hardwood).
• Softwood: from cone-bearing trees — pine.
• Ferrous metals: contain iron (steel, cast iron) and can rust. Non-ferrous metals: no iron (copper, aluminium, brass).
• Plastics: thermoplastics (can be reshaped with heat, e.g. PVC) and thermosetting plastics (set permanently, e.g. bakelite).
• Freehand sketch: a drawing made without instruments.`,
      `Workshop safety rules:
• Wear an apron/overall, goggles and boots; tie back long hair.
• Never run or play in the workshop.
• Keep tools sharp and in good condition; carry sharp tools pointing down.
• Switch off machines before cleaning them.

Hand tools and uses:
• Measuring/marking: steel rule, try square, marking gauge, scriber.
• Cutting: tenon saw, hacksaw (metal), chisel.
• Driving: claw hammer, screwdriver, mallet.
• Holding: bench vice, G-clamp.
• Smoothing: jack plane, file.

Example 1: Which saw is used to cut metal? A hacksaw.

Freehand sketching: hold the pencil lightly, use faint construction lines (boxes and centre lines) first, then darken the final outline. Isometric-style sketches show three faces of an object.

Example 2: Why is aluminium used for cooking pots? It is light, conducts heat well and does not rust.`,
      `• Safety rules protect you and others.
• Hardwoods: iroko, mahogany. Softwood: pine.
• Ferrous metals rust; non-ferrous metals do not.
• Use light construction lines first in sketching.`,
      `Question 1: Give three workshop safety rules.
Solution: Wear protective clothing, do not play in the workshop, use the correct tool for the job.

Question 2: Name one ferrous and one non-ferrous metal.
Solution: Steel (ferrous) and copper (non-ferrous).

Question 3: What tool holds work firmly on the bench?
Solution: A bench vice (or G-clamp).`,
    ],
    related: ['Orthographic Projection', 'Mechanisms', 'Building Materials'],
    quiz: [
      ['Which metal is ferrous?', ['Copper', 'Aluminium', 'Steel', 'Brass'], 2, 'Steel contains iron.', 'easy'],
      ['Which tool cuts metal?', ['Tenon saw', 'Hacksaw', 'Jack plane', 'Mallet'], 1, 'A hacksaw has fine teeth for metal.', 'easy'],
      ['Which plastic can be reshaped by heating?', ['Thermosetting plastic', 'Thermoplastic', 'Bakelite', 'Hardwood'], 1, 'Thermoplastics soften when heated and can be reshaped.', 'medium'],
    ],
  },
  {
    query: 'JSS 1 ICT Computer Generations Keyboarding',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to describe the five generations of computers, explain hardware and software, state the functions of an operating system, and type with correct keyboarding technique.',
    rule: 'Home keys: left hand on A S D F, right hand on J K L ;. Your thumbs rest on the space bar.',
    sections: [
      `• Computer: an electronic device that accepts data (input), processes it, stores it and produces information (output).
• Hardware: the physical parts (CPU, monitor, keyboard, hard disk).
• Software: the programs (operating system, applications).
• Operating system: manages hardware and software, e.g. Windows, Linux, macOS, Android.
• Keyboarding: typing using the correct finger for each key.`,
      `Generations of computers:
• 1st (1940s–1950s): vacuum tubes — huge, hot, e.g. ENIAC.
• 2nd (1950s–1960s): transistors — smaller, faster.
• 3rd (1960s–1970s): integrated circuits (ICs).
• 4th (1970s–present): microprocessors — personal computers.
• 5th (present and future): artificial intelligence, parallel processing.

Example 1: Which generation introduced the microprocessor? The 4th generation.

Functions of an OS: starting the computer (booting), managing files, running programs, managing memory, and controlling devices.

Keyboarding technique:
• Sit upright, feet flat, wrists slightly raised.
• Keep fingers on the home keys and return to them after every stroke.
• The bumps on F and J help you find the home position without looking.
• Practise: "asdf jkl;" then "sad lad fad".

Example 2: Which keys have small bumps to guide your index fingers? F and J.`,
      `• Vacuum tubes → transistors → ICs → microprocessors → AI.
• Hardware can be touched; software cannot.
• The OS manages the whole computer.
• Touch typing improves speed and accuracy.`,
      `Question 1: What component was used in first-generation computers?
Solution: Vacuum tubes.

Question 2: Give two functions of an operating system.
Solution: Managing files and running programs (also booting and controlling devices).

Question 3: Which fingers rest on F and J?
Solution: The left and right index fingers.`,
    ],
    related: ['Word Processing', 'Internet Basics', 'Algorithms'],
    quiz: [
      ['First-generation computers used…', ['Transistors', 'Vacuum tubes', 'Microprocessors', 'Integrated circuits'], 1, 'Vacuum tubes were used in the 1940s–50s.', 'easy'],
      ['Which is software?', ['Monitor', 'Windows', 'Mouse', 'Hard disk'], 1, 'Windows is an operating system (software).', 'easy'],
      ['Which generation is associated with artificial intelligence?', ['2nd', '3rd', '4th', '5th'], 3, 'The 5th generation focuses on AI.', 'medium'],
    ],
  },
  {
    query: 'JSS 1 Business Studies Office Bookkeeping',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to describe an office and office procedures, name departments in an organisation and their functions, describe the duties of a clerical officer, and explain the purpose of bookkeeping.',
    rule: 'Bookkeeping records every business transaction accurately, so the owner always knows the financial position.',
    sections: [
      `• Office: a place where clerical and administrative work is done.
• Office procedure: the standard way office tasks are carried out (receiving mail, filing, keeping records).
• Departments: sections of an organisation with specific jobs — Administration, Accounts, Sales/Marketing, Purchasing, Production, Human Resources.
• Clerical officer: a worker who handles records, correspondence and filing.
• Bookkeeping: the systematic recording of business transactions.
• Source documents: invoices, receipts, cheques, credit notes.`,
      `Functions of departments:
• Accounts: keeps financial records, pays salaries.
• Sales/Marketing: sells products and advertises.
• Purchasing: buys materials and supplies.
• Human Resources: recruits, trains and cares for staff.

Duties of a clerical officer: filing documents, handling mail, keeping records, answering phone calls, receiving visitors, typing letters.

Example 1: Which department would order new printers for the company? Purchasing.

Bookkeeping:
• Records sales, purchases, expenses and receipts.
• Shows profit or loss and helps with tax and planning.
• Prevents fraud.

Example 2: A trader receives ₦50,000 from sales and pays ₦12,000 for rent. Both are recorded — sales as income and rent as an expense.

Qualities of a good office worker: honesty, punctuality, neatness, confidentiality and good communication.`,
      `• Departments divide work by function.
• Clerical staff handle records and correspondence.
• Every transaction needs a source document.
• Good records show profit or loss and prevent fraud.`,
      `Question 1: Name three departments in an organisation.
Solution: Accounts, Sales and Human Resources (also Purchasing, Production, Administration).

Question 2: Give two duties of a clerical officer.
Solution: Filing documents and handling mail.

Question 3: What is bookkeeping?
Solution: The systematic recording of business transactions.`,
    ],
    related: ['Double-Entry Bookkeeping', 'Consumer Rights', 'Business Communication'],
    quiz: [
      ['Which department pays staff salaries?', ['Sales', 'Accounts', 'Production', 'Purchasing'], 1, 'The Accounts department handles payments and financial records.', 'easy'],
      ['Which is a source document?', ['Calendar', 'Receipt', 'Poster', 'Notebook'], 1, 'A receipt is evidence of a transaction.', 'easy'],
      ['Keeping office information secret shows…', ['Punctuality', 'Confidentiality', 'Neatness', 'Speed'], 1, 'Confidentiality means not sharing private information.', 'medium'],
    ],
  },
  {
    query: 'JSS 1 English Grammar Composition Phonetics',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to identify the eight parts of speech, develop a paragraph with a topic sentence and supporting details, write a narrative composition, and distinguish pure vowel sounds.',
    rule: 'The eight parts of speech: noun, pronoun, verb, adjective, adverb, preposition, conjunction, interjection.',
    sections: [
      `• Noun: names a person, place, thing or idea (Lagos, teacher, honesty).
• Pronoun: replaces a noun (he, she, they, it).
• Verb: an action or state (run, is).
• Adjective: describes a noun (tall, red).
• Adverb: describes a verb, adjective or another adverb (quickly, very).
• Preposition: shows relationship (in, on, under).
• Conjunction: joins (and, but, because).
• Interjection: shows sudden feeling (Oh! Wow!).
• Phonetics: the study of speech sounds.`,
      `Example 1 (parts of speech): "Wow! The tall girl quickly ran into the hall."
• Wow (interjection), tall (adjective), girl/hall (nouns), quickly (adverb), ran (verb), into (preposition).

Paragraph development:
• Topic sentence: states the main idea.
• Supporting sentences: examples, facts, explanations.
• Concluding sentence: wraps up.

Narrative composition — "The Day I Will Never Forget":
• Use the first person ("I"), past tense, a clear sequence (first, then, finally), and an ending that reflects on the lesson learnt.

Phonetics — pure vowels (monophthongs):
• /iː/ as in "seat", /ɪ/ as in "sit".
• /uː/ as in "pool", /ʊ/ as in "pull".
• /æ/ as in "cat", /ɑː/ as in "cart", /ʌ/ as in "cut".

Example 2: Which word has the /iː/ sound: "ship" or "sheep"? Sheep.`,
      `• Know the eight parts of speech and their jobs.
• One paragraph = one main idea.
• Narratives use the past tense and a clear sequence of events.
• Long and short vowels change meaning: ship/sheep, pull/pool.`,
      `Question 1: Identify the adverb: "She sings beautifully."
Solution: beautifully.

Question 2: What is a topic sentence?
Solution: The sentence that states the main idea of a paragraph.

Question 3: Which word contains the /ʌ/ sound: "cut" or "cart"?
Solution: cut.`,
    ],
    related: ['Passive Voice & Formal Letters', 'Comprehension', 'Stress & Intonation'],
    quiz: [
      ['In "They arrived early", which word is a pronoun?', ['They', 'arrived', 'early', 'none'], 0, '"They" replaces the names of people.', 'easy'],
      ['Which part of speech is "Ouch!"?', ['Noun', 'Interjection', 'Adverb', 'Conjunction'], 1, 'Interjections express sudden feelings.', 'easy'],
      ['Which word has the long vowel /uː/?', ['pull', 'full', 'pool', 'put'], 2, '"Pool" has the long /uː/ sound.', 'medium'],
    ],
  },
  {
    query: 'JSS 1 Social Studies Citizenship History',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to describe our social environment, explain how a person becomes a Nigerian citizen, discuss positive values and cultural diversity, and outline key events in Nigerian history.',
    rule: 'Unity in diversity: Nigeria\'s many cultures are a strength when we respect one another.',
    sections: [
      `• Social environment: the people, institutions and relationships around us — family, school, religious bodies, community.
• Citizen: a legal member of a country with rights and duties.
• Ways of becoming a Nigerian citizen: by birth, by registration (e.g. marriage) and by naturalisation.
• Values: beliefs that guide behaviour — honesty, integrity, respect, hard work.
• Culture: the total way of life of a people — language, food, dress, religion, festivals.
• Cultural diversity: many cultures existing together.`,
      `Key dates in Nigerian history:
• 1914: Amalgamation of the Northern and Southern Protectorates by Lord Lugard.
• 1 October 1960: Independence from Britain.
• 1963: Nigeria became a republic.
• 1967–1970: Civil War.
• 1976: The 19-state structure (today 36 states and the FCT, Abuja).
• 1991: Abuja became the Federal Capital.
• 1999: Return to democratic rule (Fourth Republic).

Example 1: Who amalgamated Nigeria in 1914? Lord Frederick Lugard.

Example 2: Name three major ethnic groups. Hausa, Yoruba and Igbo — alongside many others such as Ijaw, Kanuri, Tiv, Ibibio, Fulani and Edo.

Promoting unity: inter-ethnic marriages, Unity Schools, NYSC, sports, and respecting other people's religions and languages.`,
      `• Citizenship is by birth, registration or naturalisation.
• Good values make good citizens.
• Nigeria has 36 states plus the FCT and over 250 ethnic groups.
• 1914 amalgamation; 1960 independence; 1963 republic; 1999 democracy.`,
      `Question 1: State three ways of becoming a Nigerian citizen.
Solution: By birth, registration and naturalisation.

Question 2: When did Nigeria gain independence?
Solution: 1 October 1960.

Question 3: Give two ways of promoting national unity.
Solution: The NYSC scheme and Unity Schools (also sports, inter-ethnic marriage).`,
    ],
    related: ['Rule of Law & Rights', 'State & Federal Government', 'Culture & Traditions'],
    quiz: [
      ['In which year was Nigeria amalgamated?', ['1900', '1914', '1960', '1963'], 1, 'Lord Lugard amalgamated the protectorates in 1914.', 'easy'],
      ['Which is NOT a way of becoming a Nigerian citizen?', ['Birth', 'Registration', 'Naturalisation', 'Visiting as a tourist'], 3, 'Tourists do not become citizens.', 'medium'],
      ['How many states does Nigeria have?', ['19', '21', '36', '37'], 2, 'Nigeria has 36 states plus the FCT.', 'easy'],
    ],
  },
];
