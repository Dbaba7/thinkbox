// SS 2 (Grade 11, Senior Secondary) — hand-authored lesson notes. Build: npm run lessons:build
export default [
  {
    query: 'SS 2 Mathematics Inequalities Circle Theorems Sequence Series Vectors Probability',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to solve linear inequalities, apply circle theorems, find terms and sums of arithmetic and geometric progressions, perform basic 2D vector operations, and calculate probabilities of combined events.',
    rule: 'AP: Tₙ = a + (n − 1)d, Sₙ = n/2[2a + (n − 1)d]. GP: Tₙ = arⁿ⁻¹, Sₙ = a(rⁿ − 1)/(r − 1). Reverse the inequality sign when multiplying or dividing by a negative.',
    sections: [
      `• Linear inequality: e.g. 3x − 2 < 10; the solution is a range of values.
• Circle theorems: angle at the centre = 2 × angle at the circumference; angles in the same segment are equal; opposite angles of a cyclic quadrilateral add to 180°; tangent ⟂ radius.
• Arithmetic progression (AP): constant difference d.
• Geometric progression (GP): constant ratio r.
• Vector: a quantity with magnitude and direction, written as a column (x, y). Magnitude |v| = √(x² + y²).
• Probability: P(A or B) = P(A) + P(B) for mutually exclusive events; P(A and B) = P(A) × P(B) for independent events.`,
      `Example 1 (inequality): 5 − 2x ≥ 11 → −2x ≥ 6 → x ≤ −3 (sign reversed).

Example 2 (AP): 3, 7, 11, … Find T₁₀ and S₁₀.
• a = 3, d = 4. T₁₀ = 3 + 9(4) = 39. S₁₀ = 10/2 × (6 + 36) = 210.

Example 3 (GP): 2, 6, 18, … Find T₅. a = 2, r = 3 → T₅ = 2 × 3⁴ = 162.

Example 4 (circle): A cyclic quadrilateral has one angle of 115°. Its opposite angle = 65°.

Example 5 (vectors): a = (3, 4). |a| = √(9 + 16) = 5. If b = (1, −2), then a + b = (4, 2) and 2a = (6, 8).

Example 6 (probability): A fair coin is tossed and a die is rolled. P(head and 6) = 1/2 × 1/6 = 1/12.

Example 7: A bag has 4 red and 6 blue balls. Two are drawn with replacement. P(both red) = 4/10 × 4/10 = 4/25.`,
      `• Flip the inequality sign when multiplying or dividing by a negative.
• Identify AP (add d) or GP (multiply by r) before using formulas.
• Tangent meets radius at 90°.
• "And" → multiply; "or" (mutually exclusive) → add.`,
      `Question 1: Solve 4x + 3 > 2x + 11.
Solution: 2x > 8 → x > 4.

Question 2: Find the sum of the first 20 terms of 5, 8, 11, …
Solution: S₂₀ = 10 × (10 + 57) = 670.

Question 3: Find |v| for v = (6, −8).
Solution: √(36 + 64) = 10.`,
    ],
    related: ['Logarithms', 'Matrices & Calculus', 'Trigonometry'],
    quiz: [
      ['Solve: −3x < 12', ['x < −4', 'x > −4', 'x > 4', 'x < 4'], 1, 'Dividing by −3 reverses the sign: x > −4.', 'medium'],
      ['The 6th term of the AP 2, 5, 8, … is', ['15', '17', '18', '20'], 1, 'T₆ = 2 + 5 × 3 = 17.', 'medium'],
      ['Opposite angles of a cyclic quadrilateral add up to…', ['90°', '180°', '270°', '360°'], 1, 'They are supplementary (180°).', 'easy'],
    ],
  },
  {
    query: 'SS 2 English Speech Writing Expository Essays Phrasal Verbs',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to write formal speeches and argumentative and expository essays, analyse complex sentences, use the active and passive voice appropriately, use common phrasal verbs correctly, and apply rules of stress and intonation.',
    rule: 'A phrasal verb (verb + particle) often has a meaning different from the verb alone: "put off" = postpone; "call off" = cancel.',
    sections: [
      `• Formal speech: addresses a specific audience on an occasion (prize-giving day, a debate, a public lecture).
• Expository essay: explains a topic with facts and logical organisation.
• Complex sentence: one main clause plus at least one subordinate clause.
• Phrasal verb: a verb + adverb/preposition with a special meaning.
• Stress: emphasis on a syllable or word. Emphatic stress highlights a particular word to change meaning.
• Intonation: pitch pattern — falling (statements, commands, wh-questions), rising (yes/no questions, uncertainty).`,
      `Common phrasal verbs:
• Look into = investigate. Put up with = tolerate. Turn down = reject. Give up = stop trying.
• Bring up = raise (a child or topic). Carry out = perform. Run out of = exhaust.

Example 1: "The meeting has been ___ till Monday." → put off.

Emphatic stress: "KUNLE bought the car." (not someone else) vs "Kunle bought the CAR." (not something else).

Expository essay — "The Causes and Effects of Examination Malpractice":
• Introduction: definition. Body: causes (poor preparation, pressure, corrupt officials), effects (devalued certificates, incompetent graduates), remedies. Conclusion.

Speech format: title and occasion; salutations ("The Principal, members of staff, invited guests, my fellow students…"); body; conclusion; "Thank you."

Passive use: preferred when the doer is unknown or unimportant — "The bridge was commissioned in 2020."`,
      `• Learn phrasal verbs as whole units of meaning.
• Emphatic stress depends on what is being contrasted.
• Speeches need correct salutations and direct address.
• Expository essays explain; argumentative essays persuade.`,
      `Question 1: What does "turn down" mean in "She turned down the offer"?
Solution: Rejected.

Question 2: Which word carries emphatic stress in answer to "Did Ada buy the shoes?" — "No, she BORROWED them."?
Solution: BORROWED.

Question 3: Which intonation is used for "Where are you going?"
Solution: Falling.`,
    ],
    related: ['Essays, Summary & Concord', 'Register Analysis', 'Oral English'],
    quiz: [
      ['"The match was called off." "Called off" means…', ['Postponed', 'Cancelled', 'Started', 'Won'], 1, '"Call off" means cancel.', 'easy'],
      ['"We cannot put up with noise." "Put up with" means…', ['Tolerate', 'Build', 'Increase', 'Report'], 0, '"Put up with" means tolerate.', 'easy'],
      ['Wh-questions usually take…', ['Rising intonation', 'Falling intonation', 'No intonation', 'Level stress'], 1, 'Wh-questions normally end with a fall.', 'medium'],
    ],
  },
  {
    query: 'SS 2 Biology Homeostasis Nervous System Ecology Reproduction',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to explain excretion and homeostasis, describe the nervous system and sense organs, explain ecological concepts such as food webs and biomes, and describe reproduction in flowering plants and mammals.',
    rule: 'Homeostasis keeps the internal environment constant (temperature, water, glucose) by negative feedback.',
    sections: [
      `• Excretion: removal of metabolic wastes — kidneys (urea), lungs (CO₂), skin (sweat), liver (bile pigments).
• Homeostasis: maintaining a stable internal environment.
• Nervous system: the central nervous system (brain, spinal cord) and the peripheral nervous system. Neurone types: sensory, relay, motor.
• Reflex action: a rapid automatic response (stimulus → receptor → sensory neurone → spinal cord → motor neurone → effector).
• Ecology: the study of organisms and their environment. Biome: a large ecological area (rainforest, savanna, desert).
• Food chain: grass → grasshopper → frog → snake. A food web is interlinked food chains.`,
      `Homeostasis examples:
• Temperature: when hot, we sweat and blood vessels dilate (vasodilation); when cold, we shiver and vessels constrict.
• Blood sugar: insulin lowers it (glucose → glycogen in the liver); glucagon raises it.
• Water balance: ADH makes the kidneys reabsorb more water when we are dehydrated.

Example 1: Why does a diabetic person need insulin? Their pancreas does not produce enough insulin to control blood glucose.

Sense organs: eye (sight — retina, lens, iris), ear (hearing and balance), nose, tongue, skin.

Ecology: energy flows from producers to consumers; only about 10% passes to each higher trophic level. Nigerian biomes: rainforest (south), Guinea and Sudan savanna (middle belt and north), Sahel savanna (far north).

Reproduction:
• Flowering plants: pollination (by insects or wind) → fertilisation → seed and fruit formation.
• Mammals: internal fertilisation; the embryo develops in the uterus, nourished through the placenta.`,
      `• Kidneys excrete urea and regulate water (ADH).
• Reflex arc: receptor → sensory → relay → motor → effector.
• Energy is lost at each trophic level.
• Insect-pollinated flowers are bright and scented; wind-pollinated flowers are dull with feathery stigmas.`,
      `Question 1: Name the hormone that lowers blood sugar.
Solution: Insulin.

Question 2: Give the order of a reflex arc.
Solution: Receptor → sensory neurone → relay neurone (spinal cord) → motor neurone → effector.

Question 3: In grass → grasshopper → lizard → hawk, which is the primary consumer?
Solution: The grasshopper.`,
    ],
    related: ['Cell Biology & Nutrition', 'Genetics & Evolution', 'Ecosystems'],
    quiz: [
      ['Which organ removes urea from the blood?', ['Lungs', 'Kidney', 'Heart', 'Stomach'], 1, 'The kidneys filter urea into urine.', 'easy'],
      ['Which neurone carries impulses from the CNS to muscles?', ['Sensory', 'Relay', 'Motor', 'Receptor'], 2, 'Motor neurones carry impulses to effectors.', 'medium'],
      ['In a food chain, plants are…', ['Consumers', 'Producers', 'Decomposers', 'Predators'], 1, 'Plants make food by photosynthesis — they are producers.', 'easy'],
    ],
  },
  {
    query: 'SS 2 Economics Market Structures National Income Banking Inflation',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to compare market structures, explain how national income is measured, describe the functions of money and the Central Bank, explain monetary policy, and discuss the causes and control of inflation.',
    rule: 'GNP = GDP + net income from abroad. Inflation is a persistent rise in the general price level.',
    sections: [
      `• Perfect competition: many buyers and sellers, identical products, free entry, price takers.
• Monopoly: a single seller with no close substitutes and barriers to entry.
• Oligopoly: a few large firms (e.g. telecoms: MTN, Airtel, Glo, 9mobile).
• Monopolistic competition: many firms with differentiated products.
• GDP: total value of goods and services produced within a country in a year.
• GNP: GDP plus net factor income from abroad.
• Money: anything generally accepted as a medium of exchange.
• Inflation: a persistent rise in the general price level.`,
      `Methods of measuring national income: the output (product) method, the income method, and the expenditure method (C + I + G + (X − M)).

Example 1: C = ₦50bn, I = ₦20bn, G = ₦30bn, X = ₦15bn, M = ₦10bn. GDP = 50 + 20 + 30 + (15 − 10) = ₦105bn.

Functions of money: medium of exchange, store of value, unit of account, standard of deferred payment.

Central Bank of Nigeria (CBN) functions: issues currency, banker to the government and to banks, lender of last resort, controls money supply, manages foreign reserves.

Monetary policy tools: Monetary Policy Rate (MPR), cash reserve ratio, open market operations, liquidity ratio.

Types of inflation: demand-pull (too much money chasing too few goods), cost-push (rising production costs), imported inflation.
Control: raise interest rates, reduce money supply, increase production, cut government spending.

Example 2: How does raising the MPR fight inflation? Borrowing becomes more expensive, so spending and money supply fall.`,
      `• Monopoly sets price; a perfect competitor takes the market price.
• GDP = C + I + G + (X − M).
• The CBN is the apex bank and controls monetary policy.
• Tight monetary policy reduces inflation.`,
      `Question 1: Give two features of a monopoly.
Solution: A single seller and barriers to entry (also no close substitutes).

Question 2: State three functions of money.
Solution: Medium of exchange, store of value, unit of account.

Question 3: What is cost-push inflation?
Solution: Inflation caused by rising costs of production (wages, fuel, raw materials).`,
    ],
    related: ['Demand, Supply & Elasticity', 'Public Finance & Trade', 'Banking'],
    quiz: [
      ['A market with only a few large sellers is…', ['Monopoly', 'Oligopoly', 'Perfect competition', 'Barter'], 1, 'Oligopoly = few sellers.', 'easy'],
      ['Which is NOT a function of the Central Bank?', ['Issuing currency', 'Lender of last resort', 'Selling goods in markets', 'Banker to government'], 2, 'The CBN does not trade goods.', 'easy'],
      ['GDP using expenditure: C=40, I=10, G=20, X=5, M=8. GDP = ', ['67', '73', '83', '75'], 0, '40 + 10 + 20 + (5 − 8) = 67.', 'hard'],
    ],
  },
  {
    query: 'SS 2 Accounting Errors Partnership Accounts Shares Debentures',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to identify and correct accounting errors using a suspense account, prepare partnership accounts including goodwill and revaluation, explain company shares and debentures, and prepare control accounts.',
    rule: 'Errors that do not affect the trial balance totals are corrected by journal entries; those that do are corrected through the suspense account.',
    sections: [
      `• Errors not revealed by the trial balance: omission, commission, principle, original entry, complete reversal, compensating errors.
• Suspense account: a temporary account opened when the trial balance does not agree.
• Partnership: an association of 2–20 persons carrying on business for profit (Partnership Act 1890).
• Goodwill: the value of a business's reputation above its net assets.
• Revaluation account: records changes in asset values when a partner joins or leaves.
• Shares: units of ownership in a company (ordinary, preference). Debentures: long-term loans to a company that earn fixed interest.
• Control accounts: summary accounts for sales ledger (debtors) and purchases ledger (creditors).`,
      `Example 1 (suspense): The trial balance debit side is short by ₦500 because a sale was posted as ₦4,500 instead of ₦5,000 to the sales account.
• Correction: Debit Suspense ₦500; Credit Sales ₦500.

Partnership appropriation account: net profit − interest on capital − partners' salaries + interest on drawings = residual profit shared in the profit-sharing ratio.

Example 2: Net profit ₦120,000. A and B share equally after interest on capital of A ₦10,000 and B ₦6,000.
• Residual = 120,000 − 16,000 = 104,000 → A ₦52,000, B ₦52,000.

Goodwill: on admission of a new partner, goodwill may be credited to the old partners in their old ratio.

Shares vs debentures: shareholders are owners who receive dividends and vote; debenture holders are creditors who receive fixed interest and are repaid before shareholders on liquidation.

Sales ledger control account: opening debtors + credit sales − cash received − discounts allowed − returns inwards − bad debts = closing debtors.`,
      `• The suspense account clears when all errors are corrected.
• Appropriation shares profit after interest and salaries.
• Shareholders own; debenture holders lend.
• Control accounts check the accuracy of personal ledgers.`,
      `Question 1: Name three errors not revealed by a trial balance.
Solution: Omission, commission and principle (also original entry, reversal, compensating).

Question 2: What is goodwill?
Solution: The value of a business's reputation and customer base above its net assets.

Question 3: State one difference between shares and debentures.
Solution: Shareholders are owners paid dividends; debenture holders are lenders paid fixed interest.`,
    ],
    related: ['Double Entry & Balance Sheet', 'Incomplete Records', 'Company Accounts'],
    quiz: [
      ['Recording a purchase of a machine as an expense is an error of…', ['Omission', 'Principle', 'Commission', 'Reversal'], 1, 'Treating capital as revenue expenditure breaks an accounting principle.', 'medium'],
      ['Debenture holders receive…', ['Dividends', 'Fixed interest', 'Voting rights', 'Goodwill'], 1, 'Debentures are loans that earn fixed interest.', 'easy'],
      ['A temporary account used when the trial balance disagrees is the…', ['Capital account', 'Suspense account', 'Drawings account', 'Sales account'], 1, 'Differences are placed in a suspense account.', 'easy'],
    ],
  },
  {
    query: 'SS 2 Government Electoral Systems Pre-colonial Nigeria',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to compare electoral systems, explain the roles of political parties and pressure groups, describe the civil service, and outline the pre-colonial political systems of the Hausa-Fulani, Yoruba and Igbo.',
    rule: 'Pre-colonial systems: Hausa-Fulani — centralised (Emir); Yoruba — centralised with checks (Oba and Oyomesi); Igbo — decentralised (council of elders).',
    sections: [
      `• Electoral system: the method of converting votes into seats — simple majority (first-past-the-post), absolute majority, proportional representation.
• Franchise (suffrage): the right to vote; universal adult suffrage gives it to all adults.
• Political party: an organised group seeking to win power through elections.
• Pressure group: an organised group that influences government policy without seeking power (NLC, ASUU, NBA).
• Civil service: the body of permanent officials who implement government policy — anonymous, neutral and permanent.`,
      `Pre-colonial political systems:
• Hausa-Fulani: Emir as political and religious head; officials such as the Waziri (chief adviser), Galadima and Madawaki; Sharia law; centralised and autocratic.
• Yoruba (Oyo Empire): the Alaafin (Oba) checked by the Oyomesi (council led by the Bashorun); the Ogboni society checked the Oyomesi; the Aare Ona Kakanfo led the army.
• Igbo: acephalous (no central king in most communities) — governed by the council of elders (Amala), age grades, the Umunna, Ofo title holders and the Ozo society; direct democracy.

Example 1: Which body could ask the Alaafin to commit suicide if he became tyrannical? The Oyomesi.

Example 2: Why was indirect rule more successful in the North? An existing centralised system with Emirs who collected taxes.

Electoral bodies: INEC; registration of voters; secret ballot; electoral malpractices (rigging, vote buying) undermine democracy.`,
      `• First-past-the-post: the candidate with the most votes wins.
• Parties seek power; pressure groups seek influence.
• Civil servants are neutral, anonymous and permanent.
• The Igbo system was decentralised and democratic.`,
      `Question 1: Name two pressure groups in Nigeria.
Solution: The Nigeria Labour Congress (NLC) and ASUU (also NBA, NMA).

Question 2: Who checked the powers of the Alaafin?
Solution: The Oyomesi.

Question 3: State two features of the civil service.
Solution: Neutrality and permanence (also anonymity, hierarchy).`,
    ],
    related: ['Constitutional History & Foreign Policy', 'Sovereignty & Democracy', 'Federalism'],
    quiz: [
      ['Which pre-colonial system was largely decentralised?', ['Hausa-Fulani', 'Yoruba', 'Igbo', 'Benin'], 2, 'Most Igbo communities had no central king.', 'easy'],
      ['A group that influences policy without seeking power is a…', ['Political party', 'Pressure group', 'Civil service', 'Cabinet'], 1, 'Pressure groups lobby; they do not contest elections.', 'easy'],
      ['The chief adviser to the Emir was the…', ['Bashorun', 'Waziri', 'Ozo', 'Alaafin'], 1, 'The Waziri was the Emir\'s chief adviser.', 'medium'],
    ],
  },
  {
    query: 'SS 2 Civic Education Database Systems Data Security',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to explain the rule of law, describe human trafficking and how to prevent it, explain database management systems, and apply data security and computer ethics.',
    rule: 'Data security rests on Confidentiality, Integrity and Availability (the CIA triad).',
    sections: [
      `• Rule of law: the supremacy of the law, equality before the law, and protection of rights.
• Human trafficking: the recruitment and movement of persons by force, fraud or deception for exploitation (forced labour, sexual exploitation).
• Database Management System (DBMS): software for creating and managing databases (MS Access, MySQL, Oracle).
• Table, record (row), field (column), primary key, query, form, report.
• Data security: protecting data from unauthorised access, corruption or loss.
• Computer ethics: moral principles for computer use.`,
      `Human trafficking in Nigeria: lures include fake job offers abroad and fake scholarships. Agency: NAPTIP. Prevention: verify offers, insist on proper travel documents, report suspicious recruiters, and educate communities.

Example 1: A stranger promises a free job abroad but asks you to travel without a passport. What should you do? Refuse and report to NAPTIP or the police.

DBMS functions: data storage, retrieval with queries (SQL: SELECT name FROM students WHERE class = 'SS2';), updating, security (user permissions), and backup.

Example 2: Which object in Access asks a question of the data? A query.

Data security measures: strong passwords and two-factor authentication, encryption, firewalls, antivirus software, regular backups, physical security.
Threats: viruses and malware, phishing, hacking, data theft, power failure.

Computer ethics: respect privacy, avoid piracy and plagiarism, do not hack, and use resources responsibly. Nigeria's Cybercrimes (Prohibition, Prevention, etc.) Act 2015 punishes cybercrime.`,
      `• Report trafficking to NAPTIP or the police.
• A DBMS stores, retrieves and protects data.
• Back up data and use encryption and strong passwords.
• Phishing tricks users into revealing information — verify before you click.`,
      `Question 1: State the three elements of the CIA triad.
Solution: Confidentiality, integrity and availability.

Question 2: Give two examples of DBMS software.
Solution: MySQL and Microsoft Access (also Oracle).

Question 3: Name the agency that fights human trafficking in Nigeria.
Solution: NAPTIP.`,
    ],
    related: ['Data Processing & Hardware', 'Networking & Web Design', 'Human Rights'],
    quiz: [
      ['A fake email asking for your bank password is…', ['Encryption', 'Phishing', 'Backup', 'Firewall'], 1, 'Phishing tricks users into revealing information.', 'easy'],
      ['In a database, a column is called a…', ['Record', 'Field', 'Report', 'Form'], 1, 'Columns are fields; rows are records.', 'easy'],
      ['Which law punishes cybercrime in Nigeria?', ['Land Use Act', 'Cybercrimes Act 2015', 'Electoral Act', 'Companies Act'], 1, 'The Cybercrimes (Prohibition, Prevention, etc.) Act 2015.', 'medium'],
    ],
  },
];
