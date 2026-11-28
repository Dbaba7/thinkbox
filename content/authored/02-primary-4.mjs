// Primary 4 (Grade 4, Middle Basic) — hand-authored lesson notes. Build: npm run lessons:build
export default [
  {
    query: 'Primary 4 Mathematics Operations',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to add and subtract numbers up to 10,000, multiply 3-digit numbers by 2-digit numbers, and carry out long division with and without remainders.',
    rule: 'Line up digits by place value (units under units). In long division repeat: Divide, Multiply, Subtract, Bring down.',
    sections: [
      `• Sum: the answer to an addition.  • Difference: the answer to a subtraction.
• Product: the answer to a multiplication.  • Quotient: the answer to a division.
• Remainder: what is left over when a number does not divide exactly.
• Dividend ÷ Divisor = Quotient (remainder).`,
      `Example 1 (addition with carrying): 4,586 + 2,739
• Units 6 + 9 = 15 → write 5, carry 1. Tens 8 + 3 + 1 = 12 → write 2, carry 1.
• Hundreds 5 + 7 + 1 = 13 → write 3, carry 1. Thousands 4 + 2 + 1 = 7. Answer: 7,325.

Example 2 (multiplication): 243 × 25
• 243 × 5 = 1,215.  243 × 20 = 4,860.  1,215 + 4,860 = 6,075.

Example 3 (long division): 864 ÷ 4
• 8 ÷ 4 = 2. 6 ÷ 4 = 1 remainder 2. Bring down 4 → 24 ÷ 4 = 6. Answer: 216.

Example 4 (with remainder): 157 ÷ 6
• 15 ÷ 6 = 2 r 3. Bring down 7 → 37 ÷ 6 = 6 r 1. Answer: 26 remainder 1.
• Check: 26 × 6 + 1 = 157 ✓`,
      `• Always start adding and subtracting from the units column.
• Multiply by the units digit first, then by the tens digit (remember the 0).
• Check division by multiplying back: quotient × divisor + remainder = dividend.
• Estimate first to see if your answer is sensible.`,
      `Question 1: 6,002 − 3,457
Solution: Borrowing across the zeros gives 2,545. Check: 2,545 + 3,457 = 6,002.

Question 2: 132 × 14
Solution: 132 × 4 = 528; 132 × 10 = 1,320; total 1,848.

Question 3: A school shares 950 exercise books equally among 8 classes. How many does each class get and how many are left?
Solution: 950 ÷ 8 = 118 remainder 6. Each class gets 118; 6 are left.`,
    ],
    related: ['Fractions & Measurement', 'Geometry & Data', 'Place Value'],
    quiz: [
      ['What is 3,568 + 1,275?', ['4,843', '4,833', '4,743', '5,843'], 0, '8+5=13 (write 3, carry 1); 6+7+1=14 (write 4, carry 1); 5+2+1=8; 3+1=4 → 4,843.', 'medium'],
      ['What is 125 × 12?', ['1,250', '1,500', '1,375', '1,150'], 1, '125 × 12 = 125 × 10 + 125 × 2 = 1,250 + 250 = 1,500.', 'medium'],
      ['What is 95 ÷ 4?', ['23 remainder 3', '24 remainder 1', '22 remainder 7', '23 remainder 1'], 0, '4 × 23 = 92 and 95 − 92 = 3, so 23 remainder 3.', 'hard'],
    ],
  },
  {
    query: 'Primary 4 Mathematics Fractions Measurement',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to find equivalent fractions, compare fractions, convert between units of length and mass, and calculate time intervals.',
    rule: 'Multiply or divide the top and bottom of a fraction by the same number to get an equivalent fraction.',
    sections: [
      `• Equivalent fractions: fractions that have the same value, e.g. 1/2 = 2/4 = 4/8.
• Comparing fractions: deciding which fraction is bigger.
• Common denominator: the same bottom number used to compare fractions.
• Units: 1 km = 1,000 m; 1 m = 100 cm; 1 kg = 1,000 g.
• Time: 1 hour = 60 minutes; 1 minute = 60 seconds.`,
      `Example 1 (equivalent): Find two fractions equal to 2/3.
• 2/3 × 2/2 = 4/6. 2/3 × 3/3 = 6/9.

Example 2 (comparing): Which is bigger, 3/4 or 5/8?
• Change 3/4 to eighths: 3/4 = 6/8. Since 6/8 > 5/8, 3/4 is bigger.

Example 3 (length): Change 3.5 km to metres.
• 3.5 × 1,000 = 3,500 m.

Example 4 (time): A school assembly starts at 7:45 a.m. and ends at 8:20 a.m. How long is it?
• 7:45 to 8:00 = 15 minutes; 8:00 to 8:20 = 20 minutes. Total = 35 minutes.`,
      `• Same denominator → the bigger numerator is the bigger fraction.
• To compare, first make the denominators the same.
• Multiply to change big units to small units (km → m).
• Divide to change small units to big units (g → kg).
• Count time in steps to the next hour.`,
      `Question 1: Fill in: 3/5 = ?/10
Solution: 5 × 2 = 10, so 3 × 2 = 6 → 6/10.

Question 2: Change 4,500 g to kg.
Solution: 4,500 ÷ 1,000 = 4.5 kg.

Question 3: A film starts at 2:30 p.m. and lasts 1 hour 45 minutes. When does it end?
Solution: 2:30 + 1 hour = 3:30; + 45 minutes = 4:15 p.m.`,
    ],
    related: ['Operations & Numeration', 'Geometry & Data', 'Decimals'],
    quiz: [
      ['Which fraction is equivalent to 1/2?', ['2/3', '3/6', '1/4', '2/5'], 1, '1/2 × 3/3 = 3/6.', 'easy'],
      ['Which is bigger: 2/3 or 7/12?', ['2/3', '7/12', 'They are equal', 'Cannot tell'], 0, '2/3 = 8/12, and 8/12 > 7/12.', 'medium'],
      ['How many minutes are in 2 hours 15 minutes?', ['115', '135', '215', '125'], 1, '2 × 60 = 120, plus 15 = 135 minutes.', 'medium'],
    ],
  },
  {
    query: 'Primary 4 Mathematics Geometry Data',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to describe the properties of 2D shapes, calculate the perimeter of squares, rectangles and triangles, collect data with tally marks, and draw a bar graph.',
    rule: 'Perimeter of a rectangle = 2 × (length + width). Perimeter of a square = 4 × side.',
    sections: [
      `• 2D shape: a flat shape with length and width.
• Square: 4 equal sides, 4 right angles.  • Rectangle: opposite sides equal, 4 right angles.
• Triangle: 3 sides, 3 angles.  • Circle: round, no corners.
• Perimeter: the distance around a shape.
• Tally marks: lines used to count, grouped in fives (||||).
• Bar graph: bars of different lengths showing data.`,
      `Example 1: A rectangular garden is 12 m long and 7 m wide. Find its perimeter.
• P = 2 × (12 + 7) = 2 × 19 = 38 m.

Example 2: A square tile has a side of 9 cm. Find its perimeter.
• P = 4 × 9 = 36 cm.

Example 3 (data): Pupils' favourite fruits — Mango ||||  ||| (8), Orange |||| (5), Banana |||| | (6).
• On the bar graph, draw bars of height 8, 5 and 6. Mango is the most popular.

Example 4: A triangle has sides 5 cm, 7 cm and 8 cm. Perimeter = 5 + 7 + 8 = 20 cm.`,
      `• Count sides and corners to name a shape.
• Perimeter is measured in cm or m, not square units.
• Tally marks are bundled in fives — four lines and one across.
• A bar graph needs a title, labels and a sensible scale.`,
      `Question 1: Find the perimeter of a rectangle 15 cm by 6 cm.
Solution: 2 × (15 + 6) = 42 cm.

Question 2: How many sides does a hexagon have?
Solution: 6 sides.

Question 3: What number is shown by these tally marks: ||||  ||||  ||?
Solution: 5 + 5 + 2 = 12.`,
    ],
    related: ['Operations & Numeration', 'Fractions & Measurement', 'Area'],
    quiz: [
      ['What is the perimeter of a square with sides of 6 cm?', ['12 cm', '24 cm', '36 cm', '18 cm'], 1, '4 × 6 = 24 cm.', 'easy'],
      ['A rectangle is 10 m long and 4 m wide. What is its perimeter?', ['14 m', '40 m', '28 m', '24 m'], 2, '2 × (10 + 4) = 28 m.', 'medium'],
      ['Which shape has 4 equal sides and 4 right angles?', ['Rectangle', 'Square', 'Triangle', 'Pentagon'], 1, 'Only the square has all four sides equal and four right angles.', 'easy'],
    ],
  },
  {
    query: 'Primary 4 English Grammar Structure',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to identify adverbs, prepositions and conjunctions in sentences, use them correctly, and make the verb agree with its subject.',
    rule: 'A singular subject takes a singular verb (She runs); a plural subject takes a plural verb (They run).',
    sections: [
      `• Adverb: a word that tells how, when or where an action happens (quickly, yesterday, here).
• Preposition: a word that shows position or relationship (in, on, under, beside, between).
• Conjunction: a joining word (and, but, or, because, so).
• Subject: who or what the sentence is about.
• Subject-verb agreement: the verb must match the subject in number.`,
      `Adverbs: "Chika sang beautifully." (how) "We travelled yesterday." (when)
Prepositions: "The book is on the table." "The cat hid under the chair."
Conjunctions: "I was hungry, so I ate." "She is tired but happy."

Example 1: Underline the adverb: "The boy ran quickly to school."
• quickly — it tells how he ran.

Example 2 (agreement):
• The girl plays football. (singular subject → plays)
• The girls play football. (plural subject → play)
• Each of the pupils has a book. ("each" is singular → has)`,
      `• Many adverbs end in -ly, but not all (fast, well, soon).
• Prepositions usually come before a noun or pronoun.
• Conjunctions join words, phrases or sentences.
• Singular subject + verb with -s; plural subject + verb without -s.`,
      `Question 1: Choose the correct verb: "My brother (go/goes) to school."
Solution: goes — "my brother" is singular.

Question 2: Join with a conjunction: "It rained. We stayed indoors."
Solution: It rained, so we stayed indoors.

Question 3: Identify the preposition: "The ball is between the two chairs."
Solution: between.`,
    ],
    related: ['Composition & Reading', 'Tenses', 'Parts of Speech'],
    quiz: [
      ['Which word is an adverb? "She spoke softly."', ['She', 'spoke', 'softly', 'none'], 2, '"Softly" tells how she spoke.', 'easy'],
      ['Choose the correct sentence.', ['The dogs barks loudly.', 'The dog bark loudly.', 'The dogs bark loudly.', 'The dog are barking.'], 2, 'Plural subject "dogs" takes the plural verb "bark".', 'medium'],
      ['Which word is a conjunction?', ['Under', 'Because', 'Quickly', 'Table'], 1, '"Because" joins two ideas.', 'easy'],
    ],
  },
  {
    query: 'Primary 4 English Composition Reading',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to write a descriptive paragraph using the five senses, plan a story with a beginning, middle and end, read a passage closely, and use new vocabulary correctly.',
    rule: 'Good descriptions use the senses — what you see, hear, smell, taste and touch.',
    sections: [
      `• Descriptive writing: writing that paints a picture with words.
• Story structure: beginning (characters and setting), middle (problem), end (solution).
• Passage analysis: reading carefully to find facts and meanings.
• Vocabulary: the words we know and use.
• Synonym: a word with a similar meaning (big/large). Antonym: an opposite (hot/cold).`,
      `Example 1 (descriptive paragraph — "Our Market"):
"Our market is busy and noisy. Traders shout prices while the smell of fried akara fills the air. Bright red tomatoes are piled high, and the ground is warm under my feet."
• Sight: bright red tomatoes. Sound: traders shout. Smell: fried akara. Touch: warm ground.

Example 2 (story plan — "The Lost Goat"):
• Beginning: Musa looks after his family's goat.
• Middle: The goat runs away during a storm.
• End: Musa finds it at the neighbour's farm and learns to tie it properly.

Reading tips:
• Read the questions first, then the passage.
• Find key words in the passage that match the question.
• Use clues around a new word to guess its meaning.`,
      `• Use describing words (adjectives) and the five senses.
• Plan your story before writing.
• Each paragraph should have one main idea.
• Learn synonyms and antonyms to improve vocabulary.
• Answer comprehension questions in full sentences.`,
      `Question 1: Give a synonym for "happy".
Solution: Glad (also joyful, cheerful).

Question 2: Give the antonym of "early".
Solution: Late.

Question 3: What are the three parts of a story?
Solution: Beginning, middle and end.`,
    ],
    related: ['Grammar & Structure', 'Letter Writing', 'Vocabulary Building'],
    quiz: [
      ['Which sense is used in "the smell of fried akara"?', ['Sight', 'Hearing', 'Smell', 'Touch'], 2, 'The sentence describes a smell.', 'easy'],
      ['What is the antonym of "difficult"?', ['Hard', 'Easy', 'Tough', 'Strong'], 1, '"Easy" is the opposite of "difficult".', 'easy'],
      ['In which part of a story is the problem usually solved?', ['Title', 'Beginning', 'Middle', 'End'], 3, 'The end of a story solves the problem.', 'medium'],
    ],
  },
  {
    query: 'Primary 4 Basic Science Digestive System Plants',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to trace the path of food through the digestive system, classify plants as flowering and non-flowering, and explain why a clean environment keeps us healthy.',
    rule: 'Food travels: mouth → gullet (oesophagus) → stomach → small intestine → large intestine → anus.',
    sections: [
      `• Digestion: breaking food down into tiny parts the body can use.
• Digestive system: the organs that digest food.
• Oesophagus (gullet): the tube from the mouth to the stomach.
• Small intestine: where digested food is absorbed into the blood.
• Flowering plants: produce flowers and seeds (mango, maize, hibiscus).
• Non-flowering plants: do not produce flowers (ferns, mosses).`,
      `The digestive journey:
1. Mouth: teeth chew food; saliva softens it.
2. Oesophagus: pushes food down to the stomach.
3. Stomach: churns food with digestive juices.
4. Small intestine: absorbs nutrients into the blood.
5. Large intestine: absorbs water; waste leaves through the anus.

Example 1: Where are nutrients absorbed into the blood?
• In the small intestine.

Classifying plants:
• Flowering: mango, orange, sunflower, maize.
• Non-flowering: fern, moss.

Example 2: Is a fern flowering or non-flowering? Non-flowering — it reproduces by spores.

Environmental cleanliness: dirty surroundings attract flies and mosquitoes, which spread diseases such as cholera and malaria.`,
      `• Chew food well — digestion starts in the mouth.
• The stomach mixes food with juices; the small intestine absorbs nutrients.
• Flowering plants make seeds; ferns and mosses do not.
• A clean environment prevents diseases.`,
      `Question 1: Name the organ that carries food from the mouth to the stomach.
Solution: The oesophagus (gullet).

Question 2: Give two examples of flowering plants.
Solution: Mango and maize (also hibiscus, orange).

Question 3: What is the main job of the large intestine?
Solution: To absorb water from undigested food and form waste.`,
    ],
    related: ['Healthy Eating', 'Parts of a Plant', 'Living Things'],
    quiz: [
      ['Where does digestion begin?', ['Stomach', 'Mouth', 'Small intestine', 'Anus'], 1, 'Chewing and saliva begin digestion in the mouth.', 'easy'],
      ['Where are most nutrients absorbed into the blood?', ['Mouth', 'Oesophagus', 'Small intestine', 'Large intestine'], 2, 'The small intestine absorbs digested nutrients.', 'medium'],
      ['Which is a non-flowering plant?', ['Mango', 'Maize', 'Fern', 'Hibiscus'], 2, 'Ferns reproduce by spores, not flowers.', 'medium'],
    ],
  },
  {
    query: 'Primary 4 Technology Computer Devices',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to care for simple tools, classify computer devices as input or output, and follow digital safety rules.',
    rule: 'Input devices send information INTO the computer; output devices bring information OUT.',
    sections: [
      `• Tool: an object that helps us do work, e.g. hammer, cutlass, screwdriver.
• Maintenance: keeping tools in good condition.
• Input device: sends data into a computer — keyboard, mouse, scanner, microphone, webcam.
• Output device: shows or gives out results — monitor, printer, speakers, projector.
• Digital safety: staying safe when using computers and the internet.`,
      `Caring for simple tools:
• Clean tools after use; oil metal parts to prevent rust.
• Store sharp tools safely, pointing downwards, out of reach of small children.
• Sharpen blades with care and repair broken handles.

Example 1: Why do we oil a hoe after use? To stop it from rusting.

Input or output?
• Scanner → input (sends pictures in).
• Printer → output (prints results on paper).
• Microphone → input; speakers → output.

Example 2: A teacher uses a projector to show a lesson. Is it input or output? Output.

Digital safety rules:
• Never share passwords, home address or phone number online.
• Tell a trusted adult if something online makes you uncomfortable.
• Do not open messages from strangers.`,
      `• Clean, oil and store tools safely.
• Keyboard, mouse, scanner, microphone = input.
• Monitor, printer, speakers, projector = output.
• Keep personal information private online.`,
      `Question 1: Name two input devices.
Solution: Keyboard and mouse (also scanner, microphone).

Question 2: Is a printer an input or output device?
Solution: Output.

Question 3: Give one rule for staying safe online.
Solution: Never share your password or home address with strangers.`,
    ],
    related: ['Simple Machines', 'Computer Hardware', 'Online Safety'],
    quiz: [
      ['Which is an output device?', ['Keyboard', 'Mouse', 'Printer', 'Scanner'], 2, 'A printer gives out information on paper.', 'easy'],
      ['Why do we oil metal tools?', ['To make them shiny only', 'To prevent rust', 'To make them heavy', 'To change colour'], 1, 'Oil keeps air and water away, preventing rust.', 'easy'],
      ['What should you do if a stranger online asks for your address?', ['Give it', 'Ignore it and tell a trusted adult', 'Send a photo', 'Ask for theirs'], 1, 'Never share personal details; tell a trusted adult.', 'medium'],
    ],
  },
  {
    query: 'Primary 4 Physical Health Safety',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to perform fundamental movement skills, describe common track events, and apply safety practices during sports.',
    rule: 'Stay in your lane, start on the signal, and never push or trip others.',
    sections: [
      `• Fundamental movement skills: basic skills such as running, jumping, throwing, catching, kicking and balancing.
• Track events: races run on a track — sprints (100 m, 200 m, 400 m), middle distance (800 m, 1,500 m) and relays.
• Relay race: a team race where runners pass a baton.
• Safety practice: actions that prevent injury.`,
      `Starting a sprint:
• "On your marks" — get into position.
• "Get set" — raise your hips, stay still.
• "Go" (or the gun) — push off quickly.

Example 1: In a 4 × 100 m relay, how far does each runner go and what is the total distance?
• Each runner covers 100 m; total = 4 × 100 = 400 m.

Relay baton passing:
• Pass the baton inside the changeover zone; the receiver starts running before taking it.

Safety practices:
• Warm up and cool down.
• Run only in your own lane.
• Wear proper canvas shoes; keep the track clear.
• Drink water and rest when tired.

Example 2: What happens if a runner leaves their lane and blocks another runner?
• They are disqualified — it is unsafe and against the rules.`,
      `• Sprints are short, fast races; middle-distance races need pace.
• Relay teams have four runners passing a baton.
• Start only on the signal; a false start can lead to disqualification.
• Safety first: warm-up, proper shoes, stay in your lane.`,
      `Question 1: Name two sprint races.
Solution: 100 m and 200 m (also 400 m).

Question 2: What object is passed in a relay race?
Solution: A baton.

Question 3: Give two safety rules for track events.
Solution: Stay in your lane and warm up before racing.`,
    ],
    related: ['Athletics', 'Field Events', 'First Aid'],
    quiz: [
      ['How many runners are in a relay team?', ['2', '3', '4', '6'], 2, 'A relay team has four runners.', 'easy'],
      ['What is passed between relay runners?', ['A ball', 'A baton', 'A flag', 'A whistle'], 1, 'Runners pass a baton.', 'easy'],
      ['Which is a sprint race?', ['1,500 m', '100 m', 'Marathon', '5,000 m'], 1, 'The 100 m is a short, fast sprint.', 'medium'],
    ],
  },
  {
    query: 'Primary 4 Civic Education Road Safety',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to explain community values, state the civic duties of citizens, read common road signs, and cross the road safely.',
    rule: 'Before crossing: STOP at the kerb, LOOK right, left, then right again, LISTEN, and cross when the road is clear.',
    sections: [
      `• Values: beliefs about what is good and right, e.g. honesty, respect, hard work.
• Civic duty: what a citizen should do for the country — obey laws, pay taxes, vote (adults), keep the environment clean.
• Highway Code: rules for all road users.
• Road signs: pictures and shapes that give road users instructions or warnings.
• Zebra crossing: black-and-white stripes where pedestrians cross.`,
      `Community values: honesty, respect for elders, cooperation, hard work, tolerance of other people's religion and culture.

Example 1: Ngozi finds a purse in class and gives it to the teacher. Which value did she show? Honesty.

Road signs (shapes and colours):
• Red circle: something you must not do (e.g. No Entry).
• Red triangle: warning (e.g. school ahead, pedestrian crossing).
• Blue circle: an instruction you must follow.
• Traffic lights: red = stop, amber = get ready, green = go.

Example 2: What should a pedestrian do when the traffic light shows red for vehicles?
• Cross carefully at the crossing, still looking both ways.

Safe habits:
• Use pedestrian bridges and zebra crossings.
• Walk facing oncoming traffic where there is no walkway.
• Never play on the road; wear a seat belt in a car.`,
      `• Good citizens are honest, respectful and law-abiding.
• Red circle = must not; red triangle = warning; blue circle = must do.
• Use zebra crossings and pedestrian bridges.
• Stop, look, listen, then cross.`,
      `Question 1: Give two civic duties of a citizen.
Solution: Obeying the law and keeping the environment clean.

Question 2: What does the amber traffic light mean?
Solution: Get ready to stop (or go).

Question 3: Where should pedestrians cross a busy road?
Solution: At a zebra crossing or using a pedestrian bridge.`,
    ],
    related: ['National Symbols', 'Rights & Duties', 'Community Helpers'],
    quiz: [
      ['What does a red traffic light mean for vehicles?', ['Go', 'Stop', 'Speed up', 'Turn left'], 1, 'Red means stop.', 'easy'],
      ['Which of these is a civic duty?', ['Littering', 'Obeying laws', 'Fighting', 'Breaking rules'], 1, 'Obeying laws is a duty of every citizen.', 'easy'],
      ['What shape and colour is a warning sign?', ['Blue circle', 'Red triangle', 'Green square', 'Yellow star'], 1, 'Warning signs are red triangles.', 'medium'],
    ],
  },
  {
    query: 'Primary 4 Agriculture Kitchen Equipment',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to classify crops by their uses, name common farm tools and their uses, identify simple kitchen equipment, and practise kitchen hygiene.',
    rule: 'Food crops feed us, cash crops earn money; clean tools and a clean kitchen keep food safe.',
    sections: [
      `• Food crops: grown mainly for eating — yam, cassava, maize, rice, beans.
• Cash crops: grown mainly for sale or export — cocoa, cotton, rubber, groundnut, oil palm.
• Farm tools: cutlass, hoe, rake, spade, watering can, wheelbarrow.
• Kitchen equipment: pot, frying pan, knife, chopping board, sieve, grater, mortar and pestle.`,
      `Classifying crops by use:
• Cereals: maize, rice, millet, sorghum.
• Tubers: yam, cassava, cocoyam.
• Legumes: beans, groundnut, soybean.
• Fruits: mango, orange, pawpaw.

Farm tools and uses:
• Cutlass: clearing bush.  • Hoe: making ridges and weeding.
• Rake: gathering rubbish and levelling soil.  • Wheelbarrow: carrying loads.

Example 1: Which tool would a farmer use to make yam ridges? A hoe.

Kitchen equipment and uses:
• Grater: grating cassava or coconut.  • Sieve: separating fine from coarse particles.
• Mortar and pestle: pounding yam or grinding pepper.

Example 2: Why should a chopping board be washed after cutting raw meat?
• To stop germs spreading to other foods.

Kitchen hygiene: wash hands before cooking, cover food, wash utensils with soap and clean water, keep the kitchen swept and dry.`,
      `• Cereals, tubers and legumes are food crops; cocoa and cotton are cash crops.
• Use each tool for its correct job and store it clean.
• Knives must be handled carefully, blade pointing down.
• Clean kitchens prevent food poisoning.`,
      `Question 1: Give two cash crops grown in Nigeria.
Solution: Cocoa and cotton (also rubber, oil palm, groundnut).

Question 2: What is a rake used for?
Solution: Gathering rubbish and levelling soil.

Question 3: Name two items of kitchen equipment.
Solution: A pot and a sieve (also grater, knife, mortar and pestle).`,
    ],
    related: ['Crop Farming', 'Personal Hygiene', 'Meal Preparation'],
    quiz: [
      ['Which is a cash crop?', ['Yam', 'Cocoa', 'Cassava', 'Millet'], 1, 'Cocoa is grown mainly for sale and export.', 'easy'],
      ['Which tool is used for clearing bush?', ['Rake', 'Cutlass', 'Watering can', 'Sieve'], 1, 'A cutlass cuts down grass and bush.', 'easy'],
      ['Which kitchen item is used for pounding yam?', ['Sieve', 'Grater', 'Mortar and pestle', 'Frying pan'], 2, 'Yam is pounded in a mortar with a pestle.', 'medium'],
    ],
  },
  {
    query: 'Primary 4 Creative Arts Pattern Music',
    intro: 'Lesson Objectives: At the end of this lesson, you will be able to design patterns using repeated motifs, name traditional Nigerian musical instruments and their groups, and take part in drama and role-play.',
    rule: 'A pattern is a motif repeated in a regular way.',
    sections: [
      `• Motif: a single shape or design that is repeated.
• Pattern: a design made by repeating a motif.
• Traditional instruments: musical instruments made and used in our culture.
• Percussion: instruments you hit or shake (drums, shekere, ogene).
• Wind: instruments you blow (flute, kakaki trumpet).
• String: instruments you pluck (goje, kora).
• Drama: telling a story by acting. Role-play: acting out a real-life situation.`,
      `Making patterns:
• Choose a motif (a triangle, leaf or dot).
• Repeat it in rows (simple repeat), turn it around (rotation) or alternate two motifs.
• Adire cloth from Abeokuta uses repeated patterns.

Example 1: Draw a border pattern using triangles: ▲▼▲▼▲▼ — the motif alternates up and down.

Traditional instruments:
• Talking drum (gangan/dundun) — percussion, Yoruba.
• Ogene (metal gong) — percussion, Igbo.
• Kakaki (long trumpet) — wind, Hausa.
• Goje (one-string fiddle) — string, Hausa.

Example 2: Is the shekere a percussion, wind or string instrument? Percussion — it is shaken.

Drama and role-play:
• Characters, dialogue (what they say), and costumes.
• Role-play example: a pupil acts as a shopkeeper, another as a customer, practising polite buying and selling.`,
      `• Patterns repeat a motif regularly.
• Percussion = hit or shake; wind = blow; string = pluck or bow.
• Talking drum, ogene, kakaki and goje are Nigerian instruments.
• In drama, speak clearly and face the audience.`,
      `Question 1: What is a motif?
Solution: A single design or shape that is repeated to form a pattern.

Question 2: Name one percussion and one wind instrument from Nigeria.
Solution: Talking drum (percussion) and kakaki (wind).

Question 3: What is role-play?
Solution: Acting out a real-life situation to practise or learn.`,
    ],
    related: ['Drawing & Crafts', 'Rhythm & Beat', 'Traditional Dances'],
    quiz: [
      ['A design repeated to make a pattern is called a…', ['Motif', 'Drum', 'Costume', 'Script'], 0, 'A motif is the single design that is repeated.', 'easy'],
      ['Which group does the talking drum belong to?', ['String', 'Wind', 'Percussion', 'Keyboard'], 2, 'Drums are played by hitting, so they are percussion.', 'easy'],
      ['The kakaki is a…', ['String instrument', 'Wind instrument', 'Percussion instrument', 'Type of dance'], 1, 'The kakaki is a long trumpet that is blown.', 'medium'],
    ],
  },
];
