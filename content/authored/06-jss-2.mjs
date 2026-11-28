// JSS 2 (Grade 8, Upper Basic) — hand-authored lesson notes. Build: npm run lessons:build
export default [
  {
    query: 'JSS 2 Mathematics Directed Numbers Factorization',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to add, subtract, multiply and divide directed numbers, expand algebraic expressions, factorise by taking out common factors, and solve linear equations involving two operations.',
    rule: 'Same signs multiply or divide to give a positive; different signs give a negative. (−)(−) = +, (−)(+) = −.',
    sections: [
      `• Directed numbers: numbers with a sign showing direction (+5, −3), e.g. temperature, height above/below sea level.
• Expansion: removing brackets by multiplying, e.g. 4(x − 3) = 4x − 12.
• Factorisation: the reverse of expansion — writing an expression as a product, e.g. 6x + 9 = 3(2x + 3).
• Common factor: a number or letter that divides every term.`,
      `Directed numbers:
• (−7) + (+3) = −4.  • (−5) − (−8) = −5 + 8 = 3.
• (−6) × (−4) = +24.  • (+20) ÷ (−5) = −4.

Example 1: The temperature at night is −3 °C and rises by 8 °C by noon. Noon temperature = −3 + 8 = 5 °C.

Expansion:
• −2(3a − 5) = −6a + 10.
• (x + 3)(x + 5) = x² + 5x + 3x + 15 = x² + 8x + 15.

Factorisation:
• 12y − 18 = 6(2y − 3).
• 5ab + 10a = 5a(b + 2).
• ax + ay + bx + by = a(x + y) + b(x + y) = (a + b)(x + y).

Example 2 (equation with two operations): 3x − 4 = x + 10 → 2x = 14 → x = 7.

Example 3: (x + 2)/3 = 5 → x + 2 = 15 → x = 13.`,
      `• Subtracting a negative is the same as adding: a − (−b) = a + b.
• Watch the sign when multiplying a bracket by a negative number.
• Factorise by finding the HCF of all terms.
• Check factorisation by expanding again.`,
      `Question 1: Evaluate (−9) × (+3) ÷ (−3).
Solution: −27 ÷ −3 = 9.

Question 2: Factorise 14m − 21n.
Solution: 7(2m − 3n).

Question 3: Solve 5(x − 2) = 3x + 4.
Solution: 5x − 10 = 3x + 4 → 2x = 14 → x = 7.`,
    ],
    related: ['Pythagoras & Pie Charts', 'Simultaneous Equations', 'Algebraic Expressions'],
    quiz: [
      ['What is (−8) − (−5)?', ['−13', '−3', '3', '13'], 1, '−8 + 5 = −3.', 'medium'],
      ['Factorise: 9x + 15', ['3(3x + 5)', '9(x + 15)', '3(3x + 15)', '15(x + 9)'], 0, 'The HCF of 9 and 15 is 3: 3(3x + 5).', 'easy'],
      ['Expand: (x + 4)(x + 2)', ['x² + 6x + 8', 'x² + 8x + 6', 'x² + 6x + 6', '2x + 6'], 0, 'x² + 2x + 4x + 8 = x² + 6x + 8.', 'medium'],
    ],
  },
  {
    query: 'JSS 2 Mathematics Pythagoras Geometry Pie Charts',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to use Pythagoras\' theorem to find missing sides in right-angled triangles, solve related word problems, and draw and interpret pie charts.',
    rule: 'Pythagoras: hypotenuse² = (side 1)² + (side 2)². Pie chart angle = (value ÷ total) × 360°.',
    sections: [
      `• Right-angled triangle: a triangle with one 90° angle.
• Hypotenuse: the longest side, opposite the right angle.
• Pythagoras' theorem: c² = a² + b², where c is the hypotenuse.
• Pythagorean triples: whole-number sets that fit the theorem — (3, 4, 5), (5, 12, 13), (8, 15, 17).
• Pie chart: a circle divided into sectors to show parts of a whole.
• Sector angle: the angle at the centre for each category.`,
      `Example 1: Find the hypotenuse when the other sides are 6 cm and 8 cm.
• c² = 36 + 64 = 100 → c = 10 cm.

Example 2: The hypotenuse is 13 m and one side is 5 m. Find the other side.
• b² = 169 − 25 = 144 → b = 12 m.

Example 3 (word problem): A ladder 10 m long leans against a wall. Its foot is 6 m from the wall. How high up the wall does it reach?
• h² = 100 − 36 = 64 → h = 8 m.

Example 4 (pie chart): 60 pupils' favourite subjects — Maths 20, English 15, Science 25.
• Maths = 20/60 × 360 = 120°. English = 15/60 × 360 = 90°. Science = 25/60 × 360 = 150°. Check: 120 + 90 + 150 = 360° ✓

Interpreting: if a sector is 72° out of 360° for 200 people, it represents 72/360 × 200 = 40 people.`,
      `• The hypotenuse is always the longest side.
• To find the hypotenuse, add the squares; to find a shorter side, subtract.
• Sector angles must add up to 360°.
• Label every sector or provide a key.`,
      `Question 1: Find the hypotenuse of a right triangle with sides 9 cm and 12 cm.
Solution: √(81 + 144) = √225 = 15 cm.

Question 2: In a pie chart of 90 students, 30 chose football. What is the sector angle?
Solution: 30/90 × 360 = 120°.

Question 3: Is a triangle with sides 7, 24 and 25 right-angled?
Solution: 7² + 24² = 49 + 576 = 625 = 25² → yes.`,
    ],
    related: ['Directed Numbers', 'Trigonometry', 'Statistics'],
    quiz: [
      ['A right triangle has sides 5 cm and 12 cm. Find the hypotenuse.', ['13 cm', '17 cm', '7 cm', '15 cm'], 0, '√(25 + 144) = √169 = 13 cm.', 'medium'],
      ['In a pie chart, 25% of the data takes an angle of…', ['25°', '45°', '90°', '180°'], 2, '25% of 360° = 90°.', 'easy'],
      ['A 15 m ladder reaches 12 m up a wall. How far is its foot from the wall?', ['3 m', '9 m', '27 m', '6 m'], 1, '√(225 − 144) = √81 = 9 m.', 'hard'],
    ],
  },
  {
    query: 'JSS 2 Basic Science Periodic Table Body Systems Energy',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to describe changes during adolescence and human reproduction, outline the respiratory and skeletal systems, give an overview of the periodic table, and explain work, energy, power and heat transfer.',
    rule: 'Work = Force × Distance (joules). Power = Work ÷ Time (watts). Heat travels by conduction, convection and radiation.',
    sections: [
      `• Puberty: the stage when the body becomes able to reproduce (about 10–16 years).
• Respiratory system: nose, trachea, bronchi, lungs (alveoli) — takes in oxygen and removes carbon dioxide.
• Periodic table: an arrangement of elements by atomic number; vertical columns are groups, horizontal rows are periods.
• Work: done when a force moves an object. Energy: the ability to do work. Power: the rate of doing work.
• Heat transfer: conduction (solids), convection (liquids and gases), radiation (no medium needed).`,
      `Adolescence: growth spurts; voice deepens in boys; breasts develop and menstruation begins in girls; hygiene and good nutrition become even more important. Reproduction begins when a male sperm cell fertilises a female egg cell.

Breathing: inhaled air reaches the alveoli, where oxygen passes into the blood and carbon dioxide passes out.

Periodic table: the first 20 elements are H, He, Li, Be, B, C, N, O, F, Ne, Na, Mg, Al, Si, P, S, Cl, Ar, K, Ca. Group 1 = alkali metals; Group 18 (0) = noble gases.

Example 1: A boy pushes a box with 50 N over 4 m. Work = 50 × 4 = 200 J.
Example 2: If he does this in 10 s, Power = 200 ÷ 10 = 20 W.

Heat transfer examples: a metal spoon in hot tea (conduction); a pot of boiling water (convection); warmth from the sun (radiation).`,
      `• Puberty brings physical and emotional changes — ask trusted adults for guidance.
• Gas exchange happens in the alveoli.
• Groups are columns; periods are rows.
• Work in joules, power in watts.`,
      `Question 1: Where does gas exchange take place in the lungs?
Solution: In the alveoli.

Question 2: A crane lifts a 2,000 N load 5 m in 20 s. Find the power.
Solution: Work = 10,000 J; Power = 10,000 ÷ 20 = 500 W.

Question 3: How does heat reach the Earth from the sun?
Solution: By radiation.`,
    ],
    related: ['Genetics & Petrochemicals', 'Human Body Systems', 'Electricity'],
    quiz: [
      ['What is the SI unit of power?', ['Joule', 'Newton', 'Watt', 'Metre'], 2, 'Power is measured in watts.', 'easy'],
      ['Heat moving through a metal rod is called…', ['Radiation', 'Convection', 'Conduction', 'Evaporation'], 2, 'Heat moves through solids by conduction.', 'easy'],
      ['A force of 30 N moves an object 5 m. How much work is done?', ['6 J', '35 J', '150 J', '25 J'], 2, 'Work = 30 × 5 = 150 J.', 'medium'],
    ],
  },
  {
    query: 'JSS 2 Basic Technology Projections Timber Electricity',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to draw first-angle orthographic projections, carry out basic geometric constructions, describe timber conversion and seasoning, and outline how electricity is generated and transmitted.',
    rule: 'First-angle projection: the plan goes BELOW the front elevation, and the end view goes on the opposite side to where it is seen from.',
    sections: [
      `• Orthographic projection: showing a 3D object in 2D views — front elevation, end elevation and plan.
• First-angle projection: the standard in Nigeria and Europe.
• Geometric construction: drawing accurate shapes with compasses and a ruler (bisecting lines, constructing angles).
• Timber conversion: sawing logs into usable planks — plain (through-and-through) sawing and quarter sawing.
• Seasoning: drying timber to reduce moisture — natural (air) or artificial (kiln).
• Transmission: carrying electricity from power stations to consumers.`,
      `Orthographic projection steps:
1. Draw the front elevation (view from the front).
2. Project the plan (view from above) directly below it.
3. Project the end view to the side.
4. Use thin projection lines and thick outlines.

Geometric constructions:
• Bisect a line: arcs from both ends meet above and below; join the intersections.
• Construct 60°: an arc from point A cuts the line at B; the same arc from B cuts the first arc at C; angle CAB = 60°. Bisect it to get 30°.

Example 1: Why is timber seasoned? To reduce moisture so it does not warp, shrink or rot, and becomes stronger and lighter.

Electricity in Nigeria: generated at hydro stations (Kainji, Jebba, Shiroro) and gas-fired thermal plants (Egbin), stepped up by transformers to high voltage for transmission, then stepped down for homes.

Example 2: Why is electricity transmitted at high voltage? To reduce energy lost as heat in the cables.`,
      `• Front elevation, plan and end view make up orthographic projection.
• Construct 60° with arcs; bisect it for 30°.
• Seasoning prevents warping and decay.
• Step-up transformers for transmission; step-down for homes.`,
      `Question 1: In first-angle projection, where is the plan placed?
Solution: Below the front elevation.

Question 2: Name two methods of seasoning timber.
Solution: Natural (air) seasoning and kiln (artificial) seasoning.

Question 3: Name one hydroelectric power station in Nigeria.
Solution: Kainji (also Jebba, Shiroro).`,
    ],
    related: ['Hand Tools & Sketching', 'Mechanisms', 'Building Construction'],
    quiz: [
      ['In first-angle projection, the plan is drawn…', ['Above the front view', 'Below the front view', 'On the left only', 'Inside the front view'], 1, 'In first-angle, the plan goes below the front elevation.', 'medium'],
      ['Seasoning timber means…', ['Painting it', 'Drying it to reduce moisture', 'Cutting it into logs', 'Polishing it'], 1, 'Seasoning removes moisture.', 'easy'],
      ['Which is a hydroelectric power station in Nigeria?', ['Egbin', 'Kainji', 'Afam', 'Sapele'], 1, 'Kainji uses water from the River Niger.', 'medium'],
    ],
  },
  {
    query: 'JSS 2 ICT Word Processing Presentation Internet',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to create and format documents in a word processor, build a simple slide presentation, apply computer ethics, and browse and search the internet effectively.',
    rule: 'Save early, save often — and give files clear names.',
    sections: [
      `• Word processing: creating, editing, formatting and printing text documents (Microsoft Word, Google Docs, LibreOffice Writer).
• Presentation software: creates slide shows (PowerPoint, Google Slides).
• Computer ethics: rules of right behaviour when using computers.
• Browser: software for viewing web pages. Search engine: finds information on the web.
• Hyperlink: clickable text or an image that opens another page.`,
      `Word processing skills:
• Formatting: font, size, bold, italics, alignment, line spacing, bullets.
• Editing: cut (Ctrl+X), copy (Ctrl+C), paste (Ctrl+V), undo (Ctrl+Z), find and replace.
• Page setup: margins, orientation, headers and footers, page numbers.

Presentations:
• One main idea per slide; few words, large text and clear pictures.
• Use the same theme throughout; add transitions sparingly.

Example 1: Which shortcut undoes your last action? Ctrl+Z.

Computer ethics: do not use others' computers or accounts without permission; do not copy software illegally (piracy); respect privacy; cite your sources.

Search strategies:
• Use specific keywords: "causes of flooding Lagos 2022".
• Use quotation marks for exact phrases: "national anthem of Nigeria".
• Use a minus sign to remove words: jaguar -car.
• Evaluate sources: check the author, date and whether the site is trustworthy.

Example 2: How would you search for the exact phrase "rule of law"? Put it in quotation marks.`,
      `• Ctrl+C copy, Ctrl+V paste, Ctrl+Z undo, Ctrl+S save.
• Good slides: few words, big text, consistent design.
• Piracy and hacking are unethical and illegal.
• Use specific keywords and check sources.`,
      `Question 1: Name two presentation software programs.
Solution: Microsoft PowerPoint and Google Slides.

Question 2: What is software piracy?
Solution: Illegally copying or distributing software.

Question 3: Give one tip for an effective web search.
Solution: Use specific keywords (or quotation marks for exact phrases).`,
    ],
    related: ['Computer Generations & Keyboarding', 'Algorithms & Spreadsheets', 'Online Safety'],
    quiz: [
      ['Which shortcut copies selected text?', ['Ctrl+V', 'Ctrl+C', 'Ctrl+X', 'Ctrl+P'], 1, 'Ctrl+C copies; Ctrl+V pastes.', 'easy'],
      ['Which is presentation software?', ['Excel', 'PowerPoint', 'Chrome', 'Paint'], 1, 'PowerPoint creates slide presentations.', 'easy'],
      ['To search for an exact phrase you should…', ['Use capital letters', 'Put it in quotation marks', 'Add many words', 'Use only one word'], 1, 'Quotation marks find the exact phrase.', 'medium'],
    ],
  },
  {
    query: 'JSS 2 Business Studies Bookkeeping Ledgers Commerce',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to apply the double-entry principle, record transactions in the cash book, journal and ledger, state consumer rights, and explain the qualities of an entrepreneur.',
    rule: 'Double entry: for every debit there is an equal and opposite credit. Debit the receiver, credit the giver.',
    sections: [
      `• Double-entry bookkeeping: every transaction is recorded twice — once as a debit and once as a credit.
• Journal: the book of original entry where transactions are first recorded.
• Ledger: the main book of accounts, with a separate account for each item.
• Cash book: records cash and bank receipts (debit side) and payments (credit side).
• Consumer: a person who buys goods and services for personal use.
• Entrepreneur: a person who starts and runs a business, taking risks to make profit.`,
      `Example 1: Ada starts a business with ₦100,000 cash.
• Debit Cash account ₦100,000 (cash received); Credit Capital account ₦100,000.

Example 2: Ada buys goods for ₦30,000 cash.
• Debit Purchases ₦30,000; Credit Cash ₦30,000.

Example 3: Ada sells goods for ₦45,000 on credit to Bola.
• Debit Bola (debtor) ₦45,000; Credit Sales ₦45,000.

Cash book layout: Dr side — date, details, amount (receipts). Cr side — date, details, amount (payments). Balance = receipts − payments.

Consumer rights: right to safety, to information, to choose, to be heard, to redress (compensation). In Nigeria, the FCCPC protects consumers.

Qualities of an entrepreneur: creativity, risk-taking, hard work, good planning, honesty, and willingness to learn from failure.`,
      `• Every debit has a matching credit.
• Cash in = debit cash; cash out = credit cash.
• Ledger accounts are balanced at the end of each period.
• Consumers have rights to safety, information, choice and redress.`,
      `Question 1: Goods bought for cash ₦20,000. Give the double entry.
Solution: Debit Purchases ₦20,000; Credit Cash ₦20,000.

Question 2: Which side of the cash book records receipts?
Solution: The debit side.

Question 3: State two consumer rights.
Solution: The right to safety and the right to information.`,
    ],
    related: ['Office & Bookkeeping', 'Trial Balance & Final Accounts', 'Entrepreneurship'],
    quiz: [
      ['Cash sales of ₦10,000: which account is debited?', ['Sales', 'Cash', 'Capital', 'Purchases'], 1, 'Cash comes in, so Cash is debited; Sales is credited.', 'medium'],
      ['The book of original entry is the…', ['Ledger', 'Journal', 'Balance sheet', 'Receipt'], 1, 'Transactions are first recorded in the journal.', 'easy'],
      ['A person who starts a business and takes risks is an…', ['Employee', 'Entrepreneur', 'Consumer', 'Auditor'], 1, 'Entrepreneurs start businesses and take risks.', 'easy'],
    ],
  },
  {
    query: 'JSS 2 English Passive Voice Formal Letters Stress',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to change sentences between active and passive voice, write a formal letter, compose an expository essay, and use correct word stress and intonation.',
    rule: 'Passive = object becomes subject + form of "be" + past participle (+ by …): "The boy kicked the ball" → "The ball was kicked by the boy."',
    sections: [
      `• Active voice: the subject does the action — "Chidi wrote the letter."
• Passive voice: the subject receives the action — "The letter was written by Chidi."
• Expository essay: explains or informs (e.g. "How to prevent malaria").
• Word stress: the syllable spoken more strongly (TEAcher, comPUter).
• Intonation: the rise and fall of the voice — falling for statements and wh-questions, rising for yes/no questions.`,
      `Active → passive:
• "The teacher marks the scripts." → "The scripts are marked by the teacher."
• "They will build a new school." → "A new school will be built (by them)."
• "Someone has stolen my bag." → "My bag has been stolen."

Example 1: Change to active — "The match was won by Kano Pillars." → "Kano Pillars won the match."

Formal letter checklist: writer's address and date; recipient's address; "Dear Sir/Madam,"; a heading; an introduction stating the purpose; body; conclusion; "Yours faithfully," and full name.

Expository essay plan — "How to Prevent Malaria":
• Introduction: what malaria is. Body: sleep under treated nets, clear stagnant water, use repellents, keep surroundings clean, seek early treatment. Conclusion: prevention is better than cure.

Stress: noun vs verb pairs — a REcord (noun) / to reCORD (verb); a PREsent / to preSENT.
Intonation: "Are you coming?" ↗ (rising); "Where are you going?" ↘ (falling).`,
      `• Passive uses "be" + past participle; the doer may be omitted.
• Formal letters need a heading and "Yours faithfully".
• Expository essays explain clearly with facts.
• Stress can change a word's meaning; intonation changes with sentence type.`,
      `Question 1: Change to passive: "Musa painted the house."
Solution: The house was painted by Musa.

Question 2: Where is the stress in the verb "object"?
Solution: obJECT (second syllable).

Question 3: Does a yes/no question usually take rising or falling intonation?
Solution: Rising.`,
    ],
    related: ['Parts of Speech & Phonetics', 'Argumentative Essays', 'Comprehension'],
    quiz: [
      ['Passive of "The cat chased the rat":', ['The rat chased the cat.', 'The rat was chased by the cat.', 'The cat was chased by the rat.', 'The rat is chasing the cat.'], 1, 'The object (rat) becomes the subject + was chased.', 'medium'],
      ['In the noun "PREsent", which syllable is stressed?', ['First', 'Second', 'Both', 'Neither'], 0, 'Nouns like PREsent stress the first syllable.', 'medium'],
      ['An essay that explains how to do something is…', ['Narrative', 'Expository', 'Descriptive', 'Informal'], 1, 'Expository essays explain and inform.', 'easy'],
    ],
  },
  {
    query: 'JSS 2 Civic Education Rule of Law Rights',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to describe the arms of government and separation of powers, explain the rule of law, discuss national consciousness, and state human rights and their limitations.',
    rule: 'Rule of law: no one is above the law, the law applies equally to all, and everyone is entitled to a fair hearing.',
    sections: [
      `• Separation of powers: the three arms of government (Legislature, Executive, Judiciary) have separate functions so no one has too much power.
• Checks and balances: each arm limits the others (e.g. the President can veto a bill; the Senate confirms ministers; courts can declare actions unconstitutional).
• Rule of law: the supremacy of the law over everyone, including leaders.
• National consciousness: awareness of and loyalty to one's country.
• Human rights: basic rights due to every person because they are human.`,
      `Principles of the rule of law (A.V. Dicey):
1. Supremacy of the law.
2. Equality before the law.
3. Protection of fundamental human rights (fair hearing).

Example 1: A governor ignores a court order. Which principle is violated? Supremacy of the law (and the separation of powers).

Promoting national consciousness: honouring national symbols, buying made-in-Nigeria goods, the NYSC, national holidays, and patriotism.

Human rights and limitations: rights can be limited by law in the interest of public safety, public order, public health and the rights of others — e.g. freedom of movement may be restricted during a curfew.

Example 2: Can freedom of expression be used to spread false and harmful stories about someone? No — defamation is limited by law.

Organisations that protect rights: the courts, the National Human Rights Commission, NGOs and the media.`,
      `• Three arms, separate powers, mutual checks.
• Nobody — not even a president — is above the law.
• Rights carry responsibilities and lawful limits.
• Patriotism builds national consciousness.`,
      `Question 1: State the three principles of the rule of law.
Solution: Supremacy of the law, equality before the law, and protection of fundamental rights.

Question 2: Give one example of checks and balances.
Solution: The President can veto bills passed by the National Assembly.

Question 3: Name one body that protects human rights in Nigeria.
Solution: The National Human Rights Commission (also the courts).`,
    ],
    related: ['Social Values & History', 'State & Global Governance', 'Constitutional Development'],
    quiz: [
      ['"No one is above the law" describes…', ['Federalism', 'The rule of law', 'Monarchy', 'Censorship'], 1, 'The rule of law means the law is supreme over everyone.', 'easy'],
      ['Which arm can declare a law unconstitutional?', ['Executive', 'Legislature', 'Judiciary', 'Police'], 2, 'Courts interpret laws and the Constitution.', 'medium'],
      ['A curfew limits which right?', ['Freedom of movement', 'Right to life', 'Fair hearing', 'Religion'], 0, 'Curfews restrict movement for public safety.', 'medium'],
    ],
  },
];
