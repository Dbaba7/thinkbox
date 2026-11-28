// Primary 5 (Grade 5, Middle Basic) — hand-authored lesson notes. Build: npm run lessons:build
export default [
  {
    query: 'Primary 5 Mathematics Decimals Ratios',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to write numbers up to 1,000 in Roman numerals, convert between fractions, decimals and percentages, and simplify and share quantities in a given ratio.',
    rule: 'Percent means "out of 100": 1/2 = 0.5 = 50%. To share in a ratio, add the parts, then find one part.',
    sections: [
      `• Roman numerals: I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1,000.
• Decimal: a number with a decimal point, e.g. 0.25.
• Percentage: a number out of 100, e.g. 25%.
• Ratio: a comparison of two quantities, e.g. 2 : 3.
• Simplest form: a ratio or fraction divided by the highest common factor.`,
      `Roman numerals:
• A smaller numeral before a bigger one is subtracted: IV = 4, IX = 9, XL = 40, XC = 90, CD = 400, CM = 900.
• Example 1: Write 749. 700 = DCC, 40 = XL, 9 = IX → DCCXLIX.

Converting:
• 3/4 = 3 ÷ 4 = 0.75 = 75%.
• 0.6 = 60% = 60/100 = 3/5.

Example 2: Simplify 12 : 18. HCF is 6 → 2 : 3.

Example 3: Share ₦600 between Ada and Bayo in the ratio 2 : 3.
• Total parts = 2 + 3 = 5. One part = 600 ÷ 5 = ₦120.
• Ada gets 2 × 120 = ₦240; Bayo gets 3 × 120 = ₦360. Check: 240 + 360 = 600 ✓`,
      `• Never repeat a Roman numeral more than three times in a row (IIII is wrong; IV is correct).
• Fraction → decimal: divide top by bottom. Decimal → percentage: multiply by 100.
• Simplify ratios like fractions.
• Ratio sharing: add the parts, divide, then multiply.`,
      `Question 1: Write 94 in Roman numerals.
Solution: 90 = XC, 4 = IV → XCIV.

Question 2: Change 2/5 to a percentage.
Solution: 2 ÷ 5 = 0.4 → 40%.

Question 3: Share 45 sweets in the ratio 4 : 5.
Solution: 9 parts; one part = 5. Shares: 20 and 25.`,
    ],
    related: ['Factors & Financial Math', 'Geometry & Measurement', 'Fractions'],
    quiz: [
      ['What is 40 in Roman numerals?', ['XXXX', 'XL', 'LX', 'IL'], 1, '40 is 10 less than 50: XL.', 'medium'],
      ['What is 0.35 as a percentage?', ['3.5%', '35%', '350%', '0.35%'], 1, '0.35 × 100 = 35%.', 'easy'],
      ['Share ₦500 in the ratio 3 : 2. What is the larger share?', ['₦200', '₦250', '₦300', '₦350'], 2, '5 parts; one part = ₦100; larger share = 3 × 100 = ₦300.', 'hard'],
    ],
  },
  {
    query: 'Primary 5 Mathematics Factors Profit Loss',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to find the LCM and HCF of numbers, solve money problems, and calculate profit, loss and percentage profit or loss.',
    rule: 'Profit = Selling Price − Cost Price. Loss = Cost Price − Selling Price. % profit = (Profit ÷ Cost Price) × 100.',
    sections: [
      `• Factor: a number that divides exactly into another (factors of 12: 1, 2, 3, 4, 6, 12).
• Multiple: the result of multiplying a number (multiples of 4: 4, 8, 12, 16…).
• HCF (Highest Common Factor): the biggest factor two numbers share.
• LCM (Lowest Common Multiple): the smallest multiple two numbers share.
• Cost Price (CP): what a trader paid. Selling Price (SP): what the trader sold for.`,
      `Example 1: Find the HCF and LCM of 12 and 18.
• Factors of 12: 1, 2, 3, 4, 6, 12. Factors of 18: 1, 2, 3, 6, 9, 18. HCF = 6.
• Multiples of 12: 12, 24, 36… Multiples of 18: 18, 36… LCM = 36.
• Check: HCF × LCM = 6 × 36 = 216 = 12 × 18 ✓

Example 2: Mama Tunde bought a bag of rice for ₦45,000 and sold it for ₦52,000.
• Profit = 52,000 − 45,000 = ₦7,000.
• % profit = (7,000 ÷ 45,000) × 100 ≈ 15.6%.

Example 3: A bicycle bought for ₦20,000 was sold for ₦17,000.
• Loss = 20,000 − 17,000 = ₦3,000. % loss = (3,000 ÷ 20,000) × 100 = 15%.

Example 4 (money): Ade buys 3 pens at ₦150 each and pays with ₦1,000. Change = 1,000 − 450 = ₦550.`,
      `• HCF is used for sharing into the biggest equal groups.
• LCM is used for finding when events happen together again.
• If SP > CP there is profit; if SP < CP there is loss.
• Percentage profit or loss is always worked out on the cost price.`,
      `Question 1: Find the LCM of 4 and 6.
Solution: Multiples of 4: 4, 8, 12; of 6: 6, 12 → LCM = 12.

Question 2: Find the HCF of 24 and 36.
Solution: 12.

Question 3: A trader buys a radio for ₦8,000 and sells it for ₦10,000. Find the percentage profit.
Solution: Profit ₦2,000; (2,000 ÷ 8,000) × 100 = 25%.`,
    ],
    related: ['Decimals & Ratios', 'Simple Interest', 'Money'],
    quiz: [
      ['What is the HCF of 8 and 12?', ['2', '4', '24', '6'], 1, 'Common factors are 1, 2 and 4; the highest is 4.', 'easy'],
      ['What is the LCM of 3 and 5?', ['8', '15', '30', '1'], 1, 'The first common multiple of 3 and 5 is 15.', 'easy'],
      ['A book bought for ₦2,000 is sold for ₦2,500. What is the percentage profit?', ['20%', '25%', '50%', '500%'], 1, 'Profit ₦500; 500 ÷ 2,000 × 100 = 25%.', 'medium'],
    ],
  },
  {
    query: 'Primary 5 Mathematics Geometry Volume',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to calculate the area of rectangles and squares, find the volume of cubes and cuboids, and identify types of lines and angles.',
    rule: 'Area = length × width (square units). Volume of a cuboid = length × width × height (cubic units).',
    sections: [
      `• Area: the space inside a flat shape, in cm² or m².
• Volume: the space inside a solid, in cm³ or m³.
• Cube: a solid with 6 equal square faces. Cuboid: a box with rectangular faces.
• Parallel lines: never meet. Perpendicular lines: meet at a right angle (90°).
• Angles: acute (less than 90°), right (90°), obtuse (between 90° and 180°), straight (180°), reflex (more than 180°).`,
      `Example 1: Find the area of a classroom floor 8 m by 6 m.
• Area = 8 × 6 = 48 m².

Example 2: Find the volume of a cuboid 10 cm × 5 cm × 4 cm.
• V = 10 × 5 × 4 = 200 cm³.

Example 3: A cube has edges of 3 cm. Find its volume.
• V = 3 × 3 × 3 = 27 cm³.

Example 4 (angles): Name each angle — 45° (acute), 90° (right), 120° (obtuse), 200° (reflex).

Example 5: A water tank is 2 m long, 1 m wide and 1.5 m high. How many cubic metres of water can it hold?
• V = 2 × 1 × 1.5 = 3 m³.`,
      `• Area uses square units; volume uses cubic units.
• Volume of a cube = side × side × side.
• Acute < 90° < obtuse < 180° < reflex.
• Railway lines are a good example of parallel lines.`,
      `Question 1: Find the area of a square of side 7 cm.
Solution: 7 × 7 = 49 cm².

Question 2: Find the volume of a box 6 cm × 4 cm × 5 cm.
Solution: 6 × 4 × 5 = 120 cm³.

Question 3: What type of angle measures 135°?
Solution: Obtuse.`,
    ],
    related: ['Perimeter', 'Decimals & Ratios', 'Composite Shapes'],
    quiz: [
      ['What is the volume of a cube with sides of 4 cm?', ['16 cm³', '48 cm³', '64 cm³', '12 cm³'], 2, '4 × 4 × 4 = 64 cm³.', 'medium'],
      ['An angle of 75° is…', ['Acute', 'Right', 'Obtuse', 'Reflex'], 0, 'Angles less than 90° are acute.', 'easy'],
      ['What is the area of a rectangle 9 m by 4 m?', ['13 m²', '26 m²', '36 m²', '18 m²'], 2, '9 × 4 = 36 m².', 'easy'],
    ],
  },
  {
    query: 'Primary 5 English Grammar Tenses',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to form and use the present continuous, past continuous, present perfect and past perfect tenses, and make verbs agree with their subjects.',
    rule: 'Continuous = be + verb-ing (is eating, was eating). Perfect = have/has/had + past participle (has eaten, had eaten).',
    sections: [
      `• Tense: the form of a verb that shows time.
• Present continuous: an action happening now — "She is reading."
• Past continuous: an action that was going on in the past — "They were playing."
• Present perfect: an action completed recently or with effects now — "I have finished my homework."
• Past perfect: an action completed before another past action — "The bus had left before we arrived."
• Concord: agreement between subject and verb.`,
      `Forming the tenses with "write":
• Present continuous: I am writing / he is writing / they are writing.
• Past continuous: I was writing / they were writing.
• Present perfect: I have written / she has written.
• Past perfect: we had written.

Example 1: Correct the error — "She have eaten." → "She has eaten." (She → has)

Example 2: Choose the tense — "When I got home, my mother ___ (cook) dinner."
• Past continuous: was cooking.

Example 3: "By the time the teacher came, we ___ (finish) the work." → had finished (past perfect).

Concord reminders: "Neither the boy nor his friends were late." (verb agrees with the nearer subject, "friends") "Everyone is here."`,
      `• Continuous tenses use a form of "be" + -ing.
• Perfect tenses use have/has/had + past participle.
• He/she/it takes "has"; I/you/we/they take "have".
• Past perfect shows the earlier of two past actions.`,
      `Question 1: Change to past continuous: "They play football."
Solution: They were playing football.

Question 2: Fill in: "Tunde ___ (visit) Abuja twice."
Solution: has visited.

Question 3: Correct: "Everybody are happy."
Solution: Everybody is happy.`,
    ],
    related: ['Formal Letters & Figures of Speech', 'Parts of Speech', 'Direct & Indirect Speech'],
    quiz: [
      ['Which sentence is in the present perfect tense?', ['She is eating.', 'She has eaten.', 'She was eating.', 'She eats.'], 1, 'Has + past participle = present perfect.', 'medium'],
      ['Choose the correct form: "They ___ sleeping when the phone rang."', ['was', 'were', 'is', 'has'], 1, '"They" takes "were" in the past continuous.', 'easy'],
      ['"The train ___ left before we reached the station."', ['has', 'have', 'had', 'is'], 2, 'Past perfect shows the earlier past action: had left.', 'medium'],
    ],
  },
  {
    query: 'Primary 5 English Formal Letters Figures of Speech',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to write formal and informal letters with the correct format, identify similes, metaphors and personification, and pronounce common vowel and consonant sounds clearly.',
    rule: 'Formal letters have two addresses and end "Yours faithfully"; informal letters have one address and end "Yours sincerely" or "Your loving friend".',
    sections: [
      `• Formal letter: written to an official or someone you do not know well (a principal, a company).
• Informal letter: written to a friend or relative.
• Simile: compares using "like" or "as" — "as brave as a lion".
• Metaphor: says one thing is another — "Our teacher is a walking dictionary."
• Personification: gives human qualities to things — "The wind whispered."
• Speech sounds: vowels (a, e, i, o, u sounds) and consonants.`,
      `Formal letter layout:
1. Writer's address and date (top right).
2. Recipient's title and address (left).
3. Salutation: "Dear Sir/Madam,"
4. Heading (title in capitals): "REQUEST FOR PERMISSION TO ATTEND A FUNCTION"
5. Body: clear and polite paragraphs.
6. Closing: "Yours faithfully," then signature and full name.

Informal letter layout: your address and date, "Dear Kemi,", friendly body, "Yours sincerely," or "Your loving friend," and first name.

Example 1: Identify the figure of speech — "The sun smiled on the farmers." → Personification.
Example 2: "She runs like a deer." → Simile. "The classroom was a zoo." → Metaphor.

Speech sounds: minimal pairs help hearing differences — ship/sheep, cut/cart, live/leave.`,
      `• Formal letters: two addresses, a heading, "Yours faithfully".
• Informal letters: one address, no heading, friendly tone.
• Simile uses like/as; metaphor does not.
• Personification makes objects act like people.`,
      `Question 1: How should a letter to your principal end?
Solution: "Yours faithfully," followed by your signature and full name.

Question 2: Identify: "He is as tall as a palm tree."
Solution: Simile.

Question 3: Identify: "The leaves danced in the wind."
Solution: Personification.`,
    ],
    related: ['Grammar & Tenses', 'Essay Writing', 'Oral English'],
    quiz: [
      ['Which closing is correct for a formal letter?', ['Your loving friend', 'Yours faithfully', 'Cheers', 'Love'], 1, 'Formal letters end with "Yours faithfully".', 'easy'],
      ['"The thunder roared angrily" is an example of…', ['Simile', 'Metaphor', 'Personification', 'Alliteration'], 2, 'Thunder is given a human feeling (anger).', 'medium'],
      ['"She sings like a bird" is a…', ['Metaphor', 'Simile', 'Hyperbole', 'Proverb'], 1, 'It compares using "like".', 'easy'],
    ],
  },
  {
    query: 'Primary 5 Basic Science Body Systems Environment',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to describe the skeletal and circulatory systems, explain erosion and pollution and how to prevent them, and state the dangers of drug abuse.',
    rule: 'The skeleton supports and protects; the heart pumps blood through blood vessels to every part of the body.',
    sections: [
      `• Skeletal system: the bones of the body (an adult has 206 bones).
• Functions of the skeleton: support, protection (skull protects the brain, ribs protect the heart and lungs), movement and making blood cells.
• Circulatory system: the heart, blood and blood vessels (arteries, veins, capillaries).
• Erosion: the washing or blowing away of topsoil.
• Pollution: making air, water or land dirty and harmful.
• Drug abuse: using drugs wrongly or without a doctor's advice.`,
      `The circulatory system:
• The heart pumps blood.
• Arteries carry blood away from the heart; veins carry blood back to the heart.
• Capillaries are tiny vessels that connect arteries and veins.

Example 1: Which bone protects the brain? The skull.

Environmental changes:
• Erosion causes: heavy rain, cutting down trees, overgrazing. Prevention: planting trees and grass, building drainage.
• Pollution types: air (smoke from generators and burning refuse), water (dumping refuse in rivers), land (plastic waste).

Example 2: How can a community reduce water pollution? Stop dumping refuse in rivers and use proper waste bins.

Drug abuse: drugs such as codeine syrup, tramadol and cannabis damage the brain, liver and lungs and lead to poor school performance and crime. Only take medicine prescribed by a doctor.`,
      `• 206 bones; the skull, ribs and spine protect vital organs.
• Arteries away from the heart, veins back to the heart.
• Trees and grass hold soil together and prevent erosion.
• Say NO to drug abuse; take medicine only as prescribed.`,
      `Question 1: Give two functions of the skeleton.
Solution: Support and protection (also movement and blood cell production).

Question 2: What do veins do?
Solution: Carry blood back to the heart.

Question 3: Give one way to prevent erosion.
Solution: Planting trees or grass to cover the soil.`,
    ],
    related: ['Digestive System', 'Energy & Technology', 'Environmental Conservation'],
    quiz: [
      ['How many bones are in an adult human body?', ['106', '206', '306', '26'], 1, 'An adult skeleton has 206 bones.', 'easy'],
      ['Which blood vessels carry blood away from the heart?', ['Veins', 'Arteries', 'Capillaries', 'Nerves'], 1, 'Arteries carry blood away from the heart.', 'medium'],
      ['Which action helps prevent erosion?', ['Cutting down trees', 'Planting grass', 'Overgrazing', 'Burning bush'], 1, 'Grass roots hold the soil together.', 'easy'],
    ],
  },
  {
    query: 'Primary 5 Technology Energy Software',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to name forms of energy and their sources, explain what an operating system does, and create, edit and save a simple document in a word processor.',
    rule: 'Energy cannot be created or destroyed — it changes from one form to another.',
    sections: [
      `• Energy: the ability to do work.
• Heat energy: from the sun, fire, electric stoves.
• Light energy: from the sun, bulbs, torches.
• Sound energy: from voices, drums, loudspeakers.
• Software: programs that tell the computer what to do.
• Operating system (OS): the main software that runs the computer, e.g. Windows, macOS, Linux, Android.
• Word processor: software for typing documents, e.g. Microsoft Word, Google Docs.`,
      `Energy changes:
• A torch: chemical energy (battery) → electrical → light and heat.
• A radio: electrical → sound.
• Rubbing palms: movement → heat.

Example 1: What energy change happens in a generator? Chemical energy (fuel) → electrical energy (plus heat and sound).

What an operating system does:
• Starts the computer, manages files and folders, runs other programs, and connects devices like printers.

Using a word processor:
1. Open the program and create a new document.
2. Type your text; use Backspace and Delete to correct mistakes.
3. Format: Bold (Ctrl+B), Italic (Ctrl+I), Underline (Ctrl+U), change font size.
4. Save (Ctrl+S) with a clear file name; print if needed.

Example 2: Which shortcut saves your work? Ctrl+S.`,
      `• Heat, light and sound are forms of energy; the sun gives heat and light.
• Energy changes form — it is not lost.
• The OS is the "manager" of the computer.
• Save your document often to avoid losing work.`,
      `Question 1: Name two sources of light energy.
Solution: The sun and a light bulb (also a torch, fire).

Question 2: Give two examples of operating systems.
Solution: Windows and Android (also macOS, Linux).

Question 3: What does Ctrl+B do in a word processor?
Solution: Makes selected text bold.`,
    ],
    related: ['Computer Devices', 'Electricity & Circuits', 'Internet Safety'],
    quiz: [
      ['Which is an operating system?', ['Microsoft Word', 'Windows', 'Google', 'Keyboard'], 1, 'Windows is an operating system; Word is an application.', 'easy'],
      ['What energy change happens in a loudspeaker?', ['Sound to light', 'Electrical to sound', 'Heat to chemical', 'Light to electrical'], 1, 'A loudspeaker changes electrical energy into sound.', 'medium'],
      ['Which keyboard shortcut saves a document?', ['Ctrl+P', 'Ctrl+S', 'Ctrl+B', 'Ctrl+Z'], 1, 'Ctrl+S saves the document.', 'easy'],
    ],
  },
  {
    query: 'Primary 5 Physical Education Gymnastics',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to describe common field events, perform basic gymnastic skills safely, and explain ways to promote good health in the community.',
    rule: 'Field events are jumps and throws; gymnastics needs balance, flexibility and a safe landing.',
    sections: [
      `• Field events: athletic events that are jumps or throws.
• Jumps: long jump, high jump, triple jump, pole vault.
• Throws: shot put, discus, javelin, hammer.
• Gymnastics: exercises showing strength, balance and flexibility — forward roll, cartwheel, handstand, balance.
• Community health: actions that keep everyone healthy — clean water, vaccination, proper waste disposal.`,
      `Long jump phases: approach run → take-off from the board → flight → landing in the sand pit.

Example 1: In the triple jump, what are the three phases? Hop, step and jump.

Forward roll safely:
• Squat, place hands on the mat, tuck your chin to your chest, push off and roll on your back, come up to standing.
• Always use a mat and have a teacher nearby.

Throwing events: the shot put is pushed from the neck, not thrown like a ball; throwers stay inside the circle.

Community health education:
• Immunisation protects children from diseases like measles and polio.
• Boil or treat drinking water.
• Sleep under insecticide-treated mosquito nets.

Example 2: Why are children vaccinated? To protect them against dangerous diseases.`,
      `• Jumps: long, high, triple, pole vault. Throws: shot, discus, javelin, hammer.
• Tuck your chin in for a forward roll and use a mat.
• Never throw a javelin or shot when someone is in the landing area.
• Clean water, vaccination and mosquito nets keep communities healthy.`,
      `Question 1: Name two throwing events.
Solution: Shot put and javelin (also discus, hammer).

Question 2: What are the phases of the triple jump?
Solution: Hop, step, jump.

Question 3: Give one way to prevent malaria in the community.
Solution: Sleeping under treated mosquito nets (also clearing stagnant water).`,
    ],
    related: ['Track Events', 'First Aid', 'Personal Hygiene'],
    quiz: [
      ['Which is a field event?', ['100 m', 'Relay', 'Long jump', '400 m'], 2, 'Long jump is a jumping (field) event.', 'easy'],
      ['In a forward roll, where should your chin be?', ['Up high', 'Tucked to your chest', 'On the mat', 'Turned sideways'], 1, 'Tucking the chin protects the neck.', 'medium'],
      ['What are the three phases of the triple jump?', ['Run, jump, fall', 'Hop, step, jump', 'Step, step, step', 'Jump, spin, land'], 1, 'The triple jump is hop, step and jump.', 'medium'],
    ],
  },
  {
    query: 'Primary 5 Civic Education Government Rights',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to explain the importance of national unity, state civic obligations, describe the three arms of government, and recognise and report child trafficking.',
    rule: 'The Legislature makes laws, the Executive carries them out, and the Judiciary interprets them.',
    sections: [
      `• National unity: people of different tribes and religions living together peacefully as one nation.
• Civic obligation: a duty a citizen owes the country.
• Government: the people and institutions that run a country.
• Legislature: the National Assembly (Senate and House of Representatives) — makes laws.
• Executive: the President, ministers and civil servants — carries out laws.
• Judiciary: the courts — interpret laws and settle disputes.
• Child trafficking: moving children from their homes to exploit them for labour or abuse.`,
      `Promoting national unity: the NYSC scheme, Unity Schools (Federal Government Colleges), national sports, and respect for all cultures.

Civic obligations: obeying laws, paying taxes, voting (adults 18+), respecting national symbols, protecting public property.

Example 1: Which arm of government would decide if a law has been broken? The Judiciary (courts).

Example 2: The governor of a state belongs to which arm of government? The Executive (at state level).

Child trafficking warning signs: strangers promising good jobs or free schooling in a city, children taken without their parents' full knowledge.
What to do: tell parents, teachers or the police. NAPTIP (National Agency for the Prohibition of Trafficking in Persons) fights trafficking in Nigeria.`,
      `• Unity is strength — Nigeria has over 250 ethnic groups.
• Legislature: makes laws; Executive: implements; Judiciary: interprets.
• Citizens have rights and duties.
• Report suspected trafficking to adults, police or NAPTIP.`,
      `Question 1: Name the three arms of government.
Solution: Legislature, Executive and Judiciary.

Question 2: Which arm makes laws?
Solution: The Legislature.

Question 3: Name the agency that fights human trafficking in Nigeria.
Solution: NAPTIP.`,
    ],
    related: ['Road Safety', 'Human Rights', 'National Symbols'],
    quiz: [
      ['Which arm of government makes laws?', ['Executive', 'Judiciary', 'Legislature', 'Police'], 2, 'The Legislature (National Assembly) makes laws.', 'easy'],
      ['Which arm interprets laws and settles disputes?', ['Judiciary', 'Executive', 'Legislature', 'Army'], 0, 'Courts (the Judiciary) interpret laws.', 'easy'],
      ['What should you do if a stranger offers to take you to the city for a "good job"?', ['Go quickly', 'Tell your parents or a teacher', 'Keep it secret', 'Pack your bag'], 1, 'This could be trafficking; tell a trusted adult.', 'medium'],
    ],
  },
  {
    query: 'Primary 5 Agriculture Soil Husbandry Meal Prep',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to name soil types and ways to keep soil fertile, describe the care of farm animals, maintain clothing, and prepare a simple balanced meal.',
    rule: 'Loamy soil is best for crops; manure and crop rotation keep soil fertile.',
    sections: [
      `• Soil types: sandy (large particles, drains fast), clay (fine particles, holds water), loamy (a mix — best for farming).
• Soil fertility: the ability of soil to supply nutrients to plants.
• Manure: decayed plant and animal waste used to enrich soil.
• Animal husbandry: rearing and caring for farm animals.
• Balanced diet: food containing carbohydrates, proteins, fats and oils, vitamins, minerals and water in the right amounts.`,
      `Keeping soil fertile:
• Add manure or compost and fertilisers (NPK).
• Crop rotation: grow different crops on the same land in turns.
• Fallowing: let land rest for some years.

Example 1: Which soil type is best for most crops? Loamy soil.

Animal husbandry basics:
• Provide clean housing, feed and water.
• Vaccinate and deworm animals; separate sick animals.

Clothing maintenance: wash with soap, rinse well, dry in the sun, iron with the correct heat, mend torn clothes, and store in a dry place.

Meal preparation (balanced meal example — jollof rice, chicken and vegetables):
• Rice: carbohydrate. Chicken: protein. Vegetables: vitamins and minerals. Oil: fat.

Example 2: Which food class does beans belong to? Protein.`,
      `• Sandy drains fast, clay holds water, loamy is best.
• Manure, compost and crop rotation keep soil fertile.
• Healthy animals need shelter, feed, water and vaccines.
• A balanced meal contains all the food classes.`,
      `Question 1: Name the three main soil types.
Solution: Sandy, clay and loamy.

Question 2: Give two ways of maintaining soil fertility.
Solution: Adding manure and crop rotation.

Question 3: Which food class does yam belong to?
Solution: Carbohydrate.`,
    ],
    related: ['Crops & Farm Tools', 'Kitchen Equipment', 'Food Nutrients'],
    quiz: [
      ['Which soil type is best for farming?', ['Sandy', 'Clay', 'Loamy', 'Rocky'], 2, 'Loamy soil holds enough water and nutrients and drains well.', 'easy'],
      ['Beans is a source of…', ['Carbohydrate', 'Protein', 'Fat', 'Vitamin only'], 1, 'Beans are rich in protein.', 'easy'],
      ['Growing different crops on the same land in turns is called…', ['Fallowing', 'Crop rotation', 'Erosion', 'Mulching'], 1, 'Crop rotation keeps soil fertile and reduces pests.', 'medium'],
    ],
  },
  {
    query: 'Primary 5 Creative Arts Craft Dance Notes',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to make a simple craft item, design motifs, name traditional Nigerian dances, and read basic musical notes and their time values.',
    rule: 'Semibreve = 4 beats, minim = 2 beats, crotchet = 1 beat, quaver = ½ beat.',
    sections: [
      `• Craft: making useful items by hand — basket weaving, bead-making, raffia work, paper craft.
• Motif design: creating a single decorative shape used in patterns.
• Traditional dance: dances that belong to a people's culture.
• Musical notes: symbols that show the length (value) of a sound.
• Stave: five lines on which music is written.`,
      `Making a paper basket:
1. Cut strips of cardboard. 2. Weave them over and under. 3. Fold up the sides and glue the edges. 4. Decorate with motifs.

Traditional dances of Nigeria:
• Atilogwu (Igbo) — energetic and acrobatic.
• Bata (Yoruba) — performed to bata drums.
• Koroso (Hausa/Fulani) and Swange (Tiv).

Example 1: Which dance is known for acrobatic jumps? Atilogwu.

Note values:
• Semibreve (whole note) = 4 beats.
• Minim (half note) = 2 beats.
• Crotchet (quarter note) = 1 beat.
• Quaver (eighth note) = ½ beat.

Example 2: How many crotchets equal one minim? 2.
Example 3: How many beats do two minims and one crotchet make? 2 + 2 + 1 = 5 beats.`,
      `• Crafts use local materials like raffia, beads, clay and fabric.
• Atilogwu, Bata, Koroso and Swange are Nigerian dances.
• Semibreve 4, minim 2, crotchet 1, quaver ½.
• Music is written on a stave of five lines.`,
      `Question 1: How many beats does a semibreve have?
Solution: 4 beats.

Question 2: Name two traditional Nigerian dances.
Solution: Atilogwu and Bata (also Koroso, Swange).

Question 3: How many quavers make one crotchet?
Solution: 2.`,
    ],
    related: ['Pattern Designing', 'Traditional Instruments', 'Drama'],
    quiz: [
      ['How many beats does a minim have?', ['1', '2', '4', '½'], 1, 'A minim (half note) lasts 2 beats.', 'easy'],
      ['Which dance is from the Igbo people?', ['Bata', 'Atilogwu', 'Koroso', 'Swange'], 1, 'Atilogwu is an Igbo acrobatic dance.', 'medium'],
      ['How many crotchets equal one semibreve?', ['2', '3', '4', '8'], 2, 'A semibreve = 4 beats = 4 crotchets.', 'medium'],
    ],
  },
];
