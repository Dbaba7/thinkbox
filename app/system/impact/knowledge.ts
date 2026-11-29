/**
 * ImpactLab knowledge base (v1).
 *
 * Six curated, source-backed guides. These are the ONLY knowledge the ImpactLab
 * AI is allowed to draw on: the server sends the matching guide with every AI
 * request and tells the model to stay inside it.
 *
 * Every guide is `reviewStatus: 'draft'` until a teacher has checked the
 * content, the facts against the listed sources, and the safety rules.
 * Numbers that turn measurements into "estimated" benefits are deliberately
 * simple and their assumptions are shown to learners.
 *
 * Age bands: "younger" = ages 6-9, "older" = ages 10-14.
 */

import type { ImpactAreaId, ImpactGuide } from './types';

const COMMON_SAFETY = [
  'Always work with your teacher or another adult nearby.',
  'Do not take photos of people’s faces. Photograph the place or the problem, not classmates.',
  'Never touch broken glass, needles, batteries, chemicals, dead animals or medical waste. Tell an adult.',
  'Wash your hands with soap and water after the activity.',
];

export const IMPACT_GUIDES: ImpactGuide[] = [
  // ───────────────────────────────────────────────────────────── FOOD WASTE
  {
    id: 'food-waste',
    title: 'Food Waste & Food Management',
    shortTitle: 'Food waste',
    accent: '#e0892b',
    tagline: 'Good food should be eaten, not thrown away.',
    keywords: [
      'food', 'leftover', 'leftovers', 'rice', 'bread', 'stew', 'spoil', 'spoiled', 'spoilt', 'rotten',
      'expired', 'compost', 'hungry', 'garri', 'beans', 'fruit', 'vegetable', 'tomato', 'scraped', 'uneaten',
      '~lunch', '~canteen', '~cafeteria', '~kitchen', '~eat', '~eating', '~plate', '~plates', '~snack', '~meal',
    ],
    examples: [
      'Lots of rice and stew is scraped into the bin after lunch.',
      'Fruit in the school shop goes bad before it is sold.',
      'Students throw away food they do not like the taste of.',
    ],
    keyIdea: {
      name: 'Plan, store, share, compost',
      points: [
        'Plan: take or cook only what will be eaten.',
        'Store: keep food cool, dry and covered so it lasts longer.',
        'Share: give good extra food to someone who needs it before it spoils.',
        'Compost: turn peels and scraps into food for the soil instead of rubbish.',
      ],
    },
    learn: {
      younger: [
        { heading: 'What is food waste?', body: 'Food waste is good food that ends up in the bin. When we throw food away, we also waste the water, the work of farmers and the money that went into making it.' },
        { heading: 'Why does it matter?', body: 'Some people do not have enough to eat. Food that rots in a dump also makes a gas that warms our planet. Eating what we take is a small thing that really helps.' },
        { heading: 'What can I do?', body: 'Take a smaller portion first. You can always go back for more! Eat fruit before it gets too soft. Peels can go into a compost heap to help plants grow.' },
      ],
      older: [
        { heading: 'Food loss vs food waste', body: 'Food loss happens between the farm and the market (for example tomatoes crushed on the way to Lagos). Food waste happens in shops, kitchens and homes when edible food is thrown away. Both use up land, water, fuel and money for nothing.' },
        { heading: 'The bigger picture', body: 'The UN estimates that about one fifth of the food available to people is wasted, mostly in homes. Rotting food in dumpsites releases methane, a powerful greenhouse gas. The world has agreed a goal (SDG 12.3) to halve food waste by 2030.' },
        { heading: 'Finding the cause', body: 'To fix food waste you first need to know why it happens. Are portions too big? Is the food served cold? Is it stored badly? A "food waste audit" (weighing or counting what is thrown away) gives you evidence before you act.' },
        { heading: 'Composting', body: 'Composting lets microbes break down peels and scraps into rich soil. A good compost heap mixes "greens" (fresh scraps, grass) with "browns" (dry leaves, paper), stays damp but not wet, and is turned to let air in. Do not add meat, fish or oily food: they smell and attract pests.' },
      ],
    },
    facts: [
      { text: 'In 2022 the world wasted about 1.05 billion tonnes of food, around 132 kg for every person.', sourceIndex: 0 },
      { text: 'About 60% of all wasted food is wasted in homes.', sourceIndex: 0 },
      { text: 'Food loss and waste produce an estimated 8–10% of the world’s greenhouse gas emissions.', sourceIndex: 0 },
    ],
    investigate: [
      { id: 'where', question: 'Where do you see the food being wasted?', options: ['School lunch / canteen', 'School shop', 'At home', 'Market or street'], why: 'Knowing the place helps you find the people who can help change it.' },
      { id: 'what', question: 'What kind of food is thrown away most?', options: ['Rice, beans or swallow', 'Bread or snacks', 'Fruit and vegetables', 'Drinks'], why: 'Different foods need different fixes. Fruit may need better storage; rice may need smaller portions.' },
      { id: 'why', question: 'Why do you think it is thrown away?', options: ['Portions are too big', 'People do not like the taste', 'It went bad before it was eaten', 'Not sure yet'], why: 'The cause decides the solution. Guessing is fine: your measurements will show if you were right.' },
      { id: 'howmuch', question: 'Roughly how much is wasted each day?', options: ['A little (a few plates)', 'Some (half a bin bag)', 'A lot (one bag or more)', 'I need to measure'], why: 'Scientists start with an estimate, then measure to check it.' },
    ],
    causes: ['Serving portions that are too large', 'Food stored where it is hot or open to flies', 'Cooking more than is needed', 'Not using food before it spoils', 'Throwing peels away instead of composting'],
    effects: ['Money and effort are wasted', 'Rotting food smells and attracts flies and rats', 'Dumpsites release methane, which warms the climate', 'Food that could have fed someone is lost'],
    sorting: {
      title: 'Eat it, share it or compost it?',
      instructions: 'Tap a bin for each item. Choose the best thing to do with it.',
      bins: [
        { id: 'eat', label: 'Eat or save for later' },
        { id: 'share', label: 'Share before it spoils' },
        { id: 'compost', label: 'Compost' },
        { id: 'bin', label: 'General bin' },
      ],
      items: [
        { name: 'Banana peel', bin: 'compost', tip: 'Peels rot quickly and make great compost.' },
        { name: 'Half-eaten sealed biscuit pack', bin: 'eat', tip: 'Close it and finish it later.' },
        { name: 'Extra loaf of fresh bread', bin: 'share', tip: 'Fresh food you cannot finish can feed someone else.' },
        { name: 'Egg shells', bin: 'compost', tip: 'Crushed shells add minerals to compost.' },
        { name: 'Leftover jollof in a covered bowl', bin: 'eat', tip: 'Cover it and keep it cool, then eat it at the next meal.' },
        { name: 'Fish bones', bin: 'bin', tip: 'Meat and fish attract pests, so keep them out of a simple compost heap.' },
        { name: 'Ripe oranges you cannot finish', bin: 'share', tip: 'Share them while they are still good.' },
        { name: 'Dry leaves from sweeping', bin: 'compost', tip: 'Dry leaves are the "browns" a compost heap needs.' },
      ],
    },
    quiz: [
      { question: 'Where is most food wasted in the world?', options: ['On farms', 'In homes', 'In restaurants', 'In space'], correctAnswer: 1, explanation: 'The UN found about 60% of food waste happens in homes.', difficulty: 'easy' },
      { question: 'What should you do first if your plate is often left half full?', options: ['Take a smaller portion first', 'Throw it away faster', 'Eat it all even if you feel sick', 'Skip meals'], correctAnswer: 0, explanation: 'Start small. You can always go back for more.', difficulty: 'easy' },
      { question: 'Which of these should NOT go in a simple compost heap?', options: ['Fruit peels', 'Dry leaves', 'Fish bones', 'Egg shells'], correctAnswer: 2, explanation: 'Meat and fish attract pests and smell bad in a simple heap.', difficulty: 'medium' },
    ],
    plans: [
      {
        id: 'portion-campaign',
        title: 'Smart Portions campaign',
        summary: 'Measure lunch waste, then run a "take less first, come back for more" campaign and measure again.',
        difficulty: 'easy',
        time: '2 weeks',
        team: '3–6 learners and a teacher',
        materials: ['Notebook and pencil', 'Card or paper for posters', 'Markers or crayons', 'A kitchen scale or a marked bucket (optional)'],
        steps: [
          'With your teacher, ask the canteen or lunch staff if you may count leftovers for 3 days.',
          'Each day, count how many plates come back with food left on them (or weigh the food waste).',
          'Write the "before" numbers in ThinkBox.',
          'Make 3 posters: "Take a little, come back for more", "Every grain counts" and one of your own.',
          'With permission, put the posters where people collect food and explain the idea at assembly.',
          'After one week, count leftovers again for 3 days and enter the "after" numbers.',
        ],
        safety: ['Only handle plates or bins if the staff say yes, and wear gloves.', 'Do not tell anyone off for wasting food. Encourage, never shame.'],
        metricIds: ['plates_with_leftovers', 'food_waste_kg'],
      },
      {
        id: 'school-compost',
        title: 'Start a school compost corner',
        summary: 'Turn fruit peels and dry leaves into compost for the school garden.',
        difficulty: 'medium',
        time: '4–8 weeks',
        team: 'A class or eco-club with a teacher',
        materials: ['A shaded corner away from classrooms', 'A bin with holes, an old basin, or a fenced pit', 'Dry leaves or shredded paper', 'Gloves', 'A stick or spade for turning', 'Water'],
        steps: [
          'Ask the head teacher for permission and a safe spot away from classrooms and water sources.',
          'Weigh or count how much peel and fruit waste goes into the bin each day for 3 days.',
          'Set up the heap: a layer of dry leaves, then peels, then leaves again.',
          'Put a sign on the compost bin saying what can and cannot go in.',
          'Turn the heap once a week and add a little water if it is dry.',
          'After 3 days of collecting, measure again how much food waste goes into the normal bin.',
          'When the compost is dark and crumbly (after several weeks), use it on the school garden.',
        ],
        safety: ['Wear gloves and wash hands after turning the heap.', 'No meat, fish, oily food or animal droppings.', 'Keep the heap covered so it does not attract rats.'],
        metricIds: ['food_waste_kg'],
      },
    ],
    metrics: [
      { id: 'plates_with_leftovers', label: 'Plates returned with food left on them (per lunch)', unit: 'plates', howToMeasure: 'Count plates with food left on them at one lunch. Do it on 3 days and use the average.', betterWhen: 'lower' },
      { id: 'food_waste_kg', label: 'Food thrown in the bin (per day)', unit: 'kg', howToMeasure: 'Weigh the food-waste bag on a kitchen scale (subtract the empty bag) once a day for 3 days and use the average.', betterWhen: 'lower', estimate: { label: 'Food saved per school term', multiplyBy: 60, unit: 'kg', basis: 'Daily saving × about 60 school days in a term.' } },
    ],
    safety: COMMON_SAFETY,
    relatedTopics: [
      { label: 'Primary 4 Basic Science: digestion and plants', query: 'Primary 4 Basic Science Digestive System Plants' },
      { label: 'SS 1 Biology: nutrition', query: 'SS 1 Biology Cell Structure Nutrition Transport Respiration' },
    ],
    sources: [
      { title: 'Food Waste Index Report 2024', publisher: 'UN Environment Programme (UNEP)', url: 'https://www.unep.org/resources/publication/food-waste-index-report-2024' },
      { title: 'Technical Platform on the Measurement and Reduction of Food Loss and Waste', publisher: 'Food and Agriculture Organization (FAO)', url: 'https://www.fao.org/platform-food-loss-waste/en/' },
      { title: 'Composting At Home', publisher: 'US Environmental Protection Agency', url: 'https://www.epa.gov/recycle/composting-home' },
      { title: 'Goal 12: Responsible consumption and production', publisher: 'United Nations', url: 'https://sdgs.un.org/goals/goal12' },
    ],
    reviewStatus: 'draft',
  },

  // ───────────────────────────────────────────────────────────── WATER
  {
    id: 'water',
    title: 'Water Conservation',
    shortTitle: 'Saving water',
    accent: '#2b8fd6',
    tagline: 'Every drop counts, especially when water is hard to get.',
    keywords: [
      'water', 'tap', 'taps', 'leak', 'leaking', 'drip', 'dripping', 'pipe', 'borehole', 'tank',
      'flood', 'puddle', 'toilet', 'flush', 'wash', 'washing', 'rain', 'rainwater', 'bucket',
      'running', 'overflow', 'well', 'drain', 'shower',
    ],
    examples: [
      'A tap in the toilets drips all day.',
      'The water tank overflows every morning when the pump is on.',
      'Students leave taps running after washing their hands.',
    ],
    keyIdea: {
      name: 'Find it, fix it, save it, catch it',
      points: [
        'Find leaks and taps left running.',
        'Fix: report leaks to an adult so they can be repaired.',
        'Save: turn the tap off while you soap your hands or brush your teeth.',
        'Catch: collect rainwater for plants and cleaning.',
      ],
    },
    learn: {
      younger: [
        { heading: 'Why save water?', body: 'We need clean water to drink, cook, wash and grow food. In many places people walk a long way or pay a lot for it. When a tap is left running, clean water just goes down the drain.' },
        { heading: 'Little drips add up', body: 'One drip seems tiny. But a tap that drips all day and night can fill many buckets! Telling an adult about a leak is a real way to help.' },
        { heading: 'Water heroes', body: 'Turn off the tap while you rub soap on your hands, then turn it on to rinse. Use a cup when brushing your teeth. Pour leftover clean drinking water onto plants.' },
      ],
      older: [
        { heading: 'Clean water is precious', body: 'Only a small part of Earth’s water is fresh water we can use. Billions of people still do not have safely managed drinking water at home. In Nigeria many schools depend on boreholes, tanks or water vendors, so wasted water costs money and fuel for pumping.' },
        { heading: 'How much does waste add up to?', body: 'A running tap can pour out about 6 litres a minute. A slowly dripping tap can waste thousands of litres a year. Measuring with a container and a timer turns a guess into evidence.' },
        { heading: 'Saving vs harvesting', body: 'Conservation means using less (fixing leaks, turning taps off, sweeping instead of hosing). Harvesting means collecting rainwater from roofs into clean containers for watering gardens and cleaning. Untreated rainwater is not safe to drink.' },
        { heading: 'Clean water and health', body: 'Saving water must never mean skipping handwashing. Washing hands with soap stops germs that cause diarrhoea. The goal is to use water wisely, not to stop using it.' },
      ],
    },
    facts: [
      { text: 'In 2022, about 2.2 billion people worldwide did not have safely managed drinking water.', sourceIndex: 0 },
      { text: 'A tap leaking one drip per second can waste over 11,000 litres of water a year.', sourceIndex: 1 },
      { text: 'A running tap uses roughly 6 litres of water every minute.', sourceIndex: 2 },
    ],
    investigate: [
      { id: 'where', question: 'Where is water being wasted?', options: ['Taps or toilets', 'Water tank or pump', 'Washing area', 'Garden or compound'], why: 'Different places have different people in charge, like a caretaker, cleaner or principal.' },
      { id: 'how', question: 'How is it wasted?', options: ['A leak or drip', 'Taps left running', 'Tank overflowing', 'Not sure yet'], why: 'A leak needs repair; a running tap needs a change in habits.' },
      { id: 'when', question: 'When does it happen most?', options: ['All the time', 'After break / lunch', 'Mornings when the pump runs', 'After rain'], why: 'Timing tells you when to check and measure.' },
      { id: 'who', question: 'Who could help fix it?', options: ['Caretaker or plumber', 'Teachers', 'Students', 'Parents / community'], why: 'Real solutions usually need the right people on your team.' },
    ],
    causes: ['Worn tap washers or broken pipes', 'Taps left open after use', 'No float valve or timer on the tank pump', 'Not knowing how much water is lost'],
    effects: ['Less water for drinking and handwashing', 'Higher costs for pumping or buying water', 'Puddles that breed mosquitoes', 'Wet floors that cause slips'],
    quiz: [
      { question: 'What is the best thing to do when you find a leaking tap at school?', options: ['Ignore it', 'Report it to an adult', 'Take the tap apart yourself', 'Cover it with paper'], correctAnswer: 1, explanation: 'Reporting it gets it fixed safely by the right person.', difficulty: 'easy' },
      { question: 'About how much water does a running tap pour out in one minute?', options: ['A spoonful', 'About 6 litres', '100 litres', 'None'], correctAnswer: 1, explanation: 'Roughly 6 litres a minute, enough to fill a small bucket.', difficulty: 'medium' },
      { question: 'Is untreated rainwater from a roof safe to drink?', options: ['Yes, always', 'No, use it for plants and cleaning', 'Only on Mondays', 'Only if it is cold'], correctAnswer: 1, explanation: 'Rainwater can pick up dirt and germs from roofs. Use it for gardens and cleaning unless it is treated.', difficulty: 'medium' },
    ],
    plans: [
      {
        id: 'leak-hunt',
        title: 'Leak Detectives',
        summary: 'Measure how much water a leak wastes, report it with evidence, and check again after it is fixed.',
        difficulty: 'easy',
        time: '1–2 weeks',
        team: '2–4 learners and a teacher',
        materials: ['A container with litre marks (or a 1-litre bottle)', 'A watch or phone timer', 'Notebook', 'A "Leak report" sheet'],
        steps: [
          'With your teacher, walk around the school and list every tap, toilet and pipe you can safely see.',
          'Mark any that drip or run. Do not touch the pipes or fittings.',
          'Hold a container under one leak for 10 minutes and read how many litres you collected.',
          'Enter the "before" number in ThinkBox. ThinkBox estimates how much is lost per day.',
          'Write a short leak report (where, how much, your estimate) and give it to the principal or caretaker.',
          'After the repair, measure again for 10 minutes and enter the "after" number.',
        ],
        safety: ['Never climb onto tanks, roofs or pump houses.', 'Stay away from electric pumps and wires near water.'],
        metricIds: ['leak_litres_10min'],
      },
      {
        id: 'tap-off-habit',
        title: 'Tap Off! habit challenge',
        summary: 'Count taps left running after break, run a reminder campaign, then count again.',
        difficulty: 'easy',
        time: '2 weeks',
        team: 'A class with a teacher',
        materials: ['Paper or card for small "Turn me off" signs', 'Tape', 'Notebook'],
        steps: [
          'After break on 3 days, count how many taps are left running or not fully closed.',
          'Enter the "before" average in ThinkBox.',
          'Make small signs: "Soap on, tap off!" and stick them near taps (with permission).',
          'Teach the 20-second handwash with the tap off while soaping.',
          'After one week, count again for 3 days and enter the "after" average.',
        ],
        safety: ['Keep floors dry: tell an adult about spills.', 'Do not stop anyone from washing their hands.'],
        metricIds: ['taps_left_running'],
      },
      {
        id: 'rain-catcher',
        title: 'Rain Catcher for the garden',
        summary: 'Collect rainwater from a low roof edge in a clean covered container to water plants.',
        difficulty: 'medium',
        time: '2–4 weeks (rainy season)',
        team: 'An eco-club with a teacher and caretaker',
        materials: ['A clean bucket or drum with a lid', 'Mesh or cloth to cover it (stops mosquitoes)', 'A gutter or the drip line of a low roof', 'A watering can'],
        steps: [
          'With an adult, choose a spot where rain runs off a low roof, away from paths.',
          'Set the container there with a mesh cover so mosquitoes cannot breed.',
          'After each rain, measure how many litres you collected.',
          'Use the water for the school garden instead of tap water and record how many litres of tap water you saved.',
        ],
        safety: ['Always cover stored water: open water breeds mosquitoes.', 'Do not drink the rainwater.', 'Only adults should handle gutters or anything at height.'],
        metricIds: ['rain_litres'],
      },
    ],
    metrics: [
      { id: 'leak_litres_10min', label: 'Water collected from a leak in 10 minutes', unit: 'litres', howToMeasure: 'Hold a marked container under the leak for exactly 10 minutes and read the level.', betterWhen: 'lower', estimate: { label: 'Water saved per day', multiplyBy: 144, unit: 'litres', basis: 'There are 144 ten-minute periods in a day, so litres in 10 minutes × 144.' } },
      { id: 'taps_left_running', label: 'Taps left running or dripping after break', unit: 'taps', howToMeasure: 'Check every tap straight after break. Count those not fully off. Average over 3 days.', betterWhen: 'lower', estimate: { label: 'Water saved per day (if each tap ran 10 minutes)', multiplyBy: 60, unit: 'litres', basis: 'About 6 litres a minute × 10 minutes for each tap no longer left running.' } },
      { id: 'rain_litres', label: 'Rainwater collected and used instead of tap water', unit: 'litres', howToMeasure: 'Count how many full buckets you used for watering, times the bucket size in litres.', betterWhen: 'higher' },
    ],
    safety: COMMON_SAFETY,
    relatedTopics: [
      { label: 'Primary 5 Basic Science: the environment', query: 'Primary 5 Basic Science Body Systems Environment' },
      { label: 'SS 2 Chemistry: water and solubility', query: 'SS 2 Chemistry Redox Electrolysis Reaction Rates Equilibrium Non-metals' },
    ],
    sources: [
      { title: 'Progress on household drinking water, sanitation and hygiene 2000–2022', publisher: 'WHO/UNICEF Joint Monitoring Programme', url: 'https://washdata.org/' },
      { title: 'Fix a Leak Week', publisher: 'US EPA WaterSense', url: 'https://www.epa.gov/watersense/fix-leak-week' },
      { title: 'Save water: tips', publisher: 'Waterwise (UK)', url: 'https://www.waterwise.org.uk/save-water/' },
      { title: 'Goal 6: Clean water and sanitation', publisher: 'United Nations', url: 'https://sdgs.un.org/goals/goal6' },
    ],
    reviewStatus: 'draft',
  },

  // ───────────────────────────────────────────────────────────── WASTE SORTING
  {
    id: 'waste-sorting',
    title: 'Waste Sorting & Recycling',
    shortTitle: 'Waste & recycling',
    accent: '#4c9a2a',
    tagline: 'Reduce, Reuse, Recycle: rubbish can become a resource.',
    keywords: [
      'waste', 'rubbish', 'trash', 'litter', 'littered', 'littering', 'dump', 'dumpsite', 'dumped',
      'plastic', 'bottle', 'sachet', 'nylon', 'wrapper', 'can', 'recycle', 'recycling', 'sort', 'sorting',
      'garbage', 'refuse', 'burning', 'burned', 'burnt', 'smoke', 'scattered', 'thrown',
      '~bin', '~dirty', '~paper', '~gutter', '~clean', '~messy', '~pollution', '~drain', '~ground', '~floor',
    ],
    examples: [
      'Pure-water sachets and bottles are scattered around the playground.',
      'All rubbish, including paper and bottles, goes into one big bin.',
      'Waste is burned behind the school and the smoke goes into classrooms.',
    ],
    keyIdea: {
      name: 'The 3Rs: Reduce, Reuse, Recycle',
      points: [
        'Reduce: make less waste in the first place (the best choice).',
        'Reuse: use things again, like bottles for planters or paper for rough work.',
        'Recycle: sort materials like plastic, paper and cans so they can be made into new things.',
        'Only what cannot be reduced, reused or recycled should go in the general bin.',
      ],
    },
    learn: {
      younger: [
        { heading: 'What are the 3Rs?', body: 'Reduce means making less rubbish. Reuse means using something again. Recycle means turning old things into new things. Reduce is the best, then Reuse, then Recycle.' },
        { heading: 'Why sort rubbish?', body: 'When plastic, paper, cans and food scraps are mixed together, they are hard to recycle. When we sort them into different bins, each one can be used again.' },
        { heading: 'Litter hurts', body: 'Litter blocks gutters, which can cause flooding. Animals can eat plastic and get sick. A clean school is healthier and nicer for everyone.' },
      ],
      older: [
        { heading: 'The waste hierarchy', body: 'The 3Rs come from the "waste hierarchy": Reduce, Reuse, Recycle, then Recover (for example energy or compost) and, last of all, safe Disposal. The higher up you act, the less pollution and cost.' },
        { heading: 'The plastic problem', body: 'Hundreds of millions of tonnes of plastic are made every year, but less than one tenth of plastic waste has been recycled worldwide. In Nigerian towns, sachets and nylon bags often end up in gutters, which helps cause floods.' },
        { heading: 'Sorting at source', body: 'Sorting is easiest where waste is made. Programmes such as LAWMA’s Blue Box in Lagos ask households to keep recyclables separate. Clean, dry, sorted materials are worth more to recyclers and waste pickers.' },
        { heading: 'Why not just burn it?', body: 'Burning plastic releases harmful smoke that can damage lungs, especially for children. Sorting, recycling and proper collection are much safer.' },
      ],
    },
    facts: [
      { text: 'Only about 9% of plastic waste worldwide has been recycled.', sourceIndex: 0 },
      { text: 'Recycling aluminium cans saves around 95% of the energy needed to make new aluminium.', sourceIndex: 2 },
      { text: 'Lagos Waste Management Authority runs a Blue Box programme that asks people to separate recyclables at home.', sourceIndex: 3 },
    ],
    investigate: [
      { id: 'what', question: 'What kind of waste do you see most?', options: ['Plastic bottles and sachets', 'Paper and cardboard', 'Food scraps', 'Mixed / everything'], why: 'The main type of waste tells you which bin or recycler you need.' },
      { id: 'where', question: 'Where does it collect?', options: ['Playground', 'Classrooms', 'Around the bins', 'Gutters and drains'], why: 'Waste piles up where bins are missing, full or far away.' },
      { id: 'bins', question: 'Are there enough bins, and are they labelled?', options: ['No bins nearby', 'Bins but always full', 'Bins but not labelled', 'Labelled bins that people ignore'], why: 'This shows whether the fix is more bins, emptying them more often, labels or awareness.' },
      { id: 'after', question: 'What happens to the rubbish after it is collected?', options: ['Collected by a truck', 'Burned', 'Dumped nearby', 'I don’t know'], why: 'Finding out where waste goes is part of investigating the whole problem.' },
    ],
    causes: ['Too few bins, or bins that are full', 'One bin for everything, so nothing is sorted', 'Single-use items like sachets and nylon bags', 'No link to a recycler or collection service', 'People not knowing what goes where'],
    effects: ['Blocked gutters and flooding', 'Mosquitoes and pests in dumped waste', 'Toxic smoke from burning', 'Plastic harming animals and soil'],
    sorting: {
      title: 'Which bin does it go in?',
      instructions: 'Tap the right bin for each item. Think about what it is made of.',
      bins: [
        { id: 'plastic', label: 'Plastic' },
        { id: 'paper', label: 'Paper & card' },
        { id: 'metal', label: 'Metal cans' },
        { id: 'organic', label: 'Food & garden' },
        { id: 'general', label: 'General waste' },
      ],
      items: [
        { name: 'Empty plastic water bottle', bin: 'plastic', tip: 'Rinse and squash it. Plastic bottles are often collected by recyclers.' },
        { name: 'Pure-water sachet', bin: 'plastic', tip: 'Clean sachets can be collected for plastic recycling. Never throw them in gutters.' },
        { name: 'Old exercise book', bin: 'paper', tip: 'Use the empty pages for rough work first, then recycle.' },
        { name: 'Cardboard box', bin: 'paper', tip: 'Flatten boxes to save space.' },
        { name: 'Drink can', bin: 'metal', tip: 'Cans can be recycled again and again.' },
        { name: 'Orange peel', bin: 'organic', tip: 'Food scraps can be composted.' },
        { name: 'Used tissue', bin: 'general', tip: 'Dirty tissue cannot be recycled.' },
        { name: 'Sweet wrapper (shiny)', bin: 'general', tip: 'Shiny mixed wrappers are hard to recycle. Reduce them where you can.' },
        { name: 'Swept leaves', bin: 'organic', tip: 'Leaves are great for compost.' },
      ],
    },
    quiz: [
      { question: 'Which of the 3Rs is the BEST choice?', options: ['Recycle', 'Reduce', 'Reuse', 'Burn'], correctAnswer: 1, explanation: 'Reducing waste means it never has to be dealt with at all.', difficulty: 'easy' },
      { question: 'Why should we sort waste into different bins?', options: ['So it looks colourful', 'So materials can be recycled', 'So bins are heavier', 'It does not matter'], correctAnswer: 1, explanation: 'Mixed waste is hard to recycle. Sorted materials can become new products.', difficulty: 'easy' },
      { question: 'Why is burning plastic waste a bad idea?', options: ['It is too slow', 'It makes harmful smoke', 'It makes the plastic stronger', 'It uses too much water'], correctAnswer: 1, explanation: 'Burning plastic releases smoke that harms lungs and the environment.', difficulty: 'medium' },
    ],
    plans: [
      {
        id: 'sorting-station',
        title: 'Build a sorting station',
        summary: 'Set up labelled bins for plastic, paper and general waste in one area, teach classmates, and check how well they are used.',
        difficulty: 'easy',
        time: '2 weeks',
        team: 'A class with a teacher',
        materials: ['3 boxes, buckets or old paint tins', 'Paper and markers for labels with pictures', 'Gloves for checking bins', 'Notebook'],
        steps: [
          'Choose one busy area (for example near the canteen) with your teacher.',
          'Before setting up, count litter pieces in a marked area (for example 10 big steps by 10 big steps).',
          'Make 3 bins with big picture labels: Plastic, Paper, General.',
          'Explain the bins to your class or at assembly. Use the sorting game to practise.',
          'After a week, wearing gloves, check 20 items in the bins and count how many are in the wrong bin.',
          'Count litter in the same area again and enter the "after" numbers.',
          'Ask your teacher to contact a local recycler or collector for the sorted plastic.',
        ],
        safety: ['Always wear gloves when checking bins.', 'Never put hands into bins blindly: tip items out onto paper.'],
        metricIds: ['litter_pieces', 'wrong_bin_items'],
      },
      {
        id: 'sachet-collection',
        title: 'Sachet & bottle collection drive',
        summary: 'Collect clean plastic bottles and sachets for a recycler instead of letting them reach the gutter.',
        difficulty: 'medium',
        time: '2–3 weeks',
        team: 'An eco-club with a teacher',
        materials: ['Large sacks', 'Gloves', 'A kitchen or luggage scale (or count items)', 'Contact for a recycler (teacher)'],
        steps: [
          'Your teacher finds a recycler or collection point that accepts plastic bottles and sachets.',
          'Count litter in a marked area to get a "before" number.',
          'Set up a collection sack in each class, labelled "Clean plastic only".',
          'Weigh or count what is collected each week.',
          'Count litter in the same area again. Record the total kilograms collected for recycling.',
        ],
        safety: ['Do not collect from roads, gutters or dumpsites.', 'Gloves on. No broken glass or sharp items.'],
        metricIds: ['litter_pieces', 'recyclables_kg'],
      },
      {
        id: 'reuse-makers',
        title: 'Reuse Makers',
        summary: 'Turn used bottles into planters or pencil holders and show how reuse reduces waste.',
        difficulty: 'easy',
        time: '1 week',
        team: '2–6 learners',
        materials: ['Clean empty plastic bottles', 'Safety scissors (an adult cuts thick plastic)', 'Soil and seeds or seedlings', 'Paint or markers'],
        steps: [
          'Collect clean bottles from home or school (no bottles that held chemicals).',
          'An adult cuts them. Decorate them as planters or pencil holders.',
          'Plant seeds or use them in class.',
          'Count how many bottles you reused and display your work.',
        ],
        safety: ['Only adults cut thick plastic.', 'Never use containers that held chemicals, fuel or medicine.'],
        metricIds: ['items_reused'],
      },
    ],
    metrics: [
      { id: 'litter_pieces', label: 'Litter pieces in your marked area', unit: 'pieces', howToMeasure: 'Mark an area (for example 10 big steps by 10 big steps). Count every piece of litter you can see without touching it.', betterWhen: 'lower' },
      { id: 'wrong_bin_items', label: 'Items in the wrong bin (out of 20 checked)', unit: 'items', howToMeasure: 'Wearing gloves, tip out and check 20 items across the bins. Count how many were in the wrong bin.', betterWhen: 'lower' },
      { id: 'recyclables_kg', label: 'Plastic collected for recycling', unit: 'kg', howToMeasure: 'Weigh the sacks on a scale before they go to the recycler.', betterWhen: 'higher' },
      { id: 'items_reused', label: 'Items given a second use', unit: 'items', howToMeasure: 'Count each bottle or container you turned into something useful.', betterWhen: 'higher' },
    ],
    safety: COMMON_SAFETY,
    relatedTopics: [
      { label: 'Primary 3 Civic Education: environmental cleanliness', query: 'Primary 3 Civic Education National Symbols' },
      { label: 'Primary 5 Basic Science: pollution', query: 'Primary 5 Basic Science Body Systems Environment' },
      { label: 'JSS 1 Basic Science: environmental pollution', query: 'JSS 1 Basic Science Matter Kinetic Energy' },
    ],
    sources: [
      { title: 'Global Plastics Outlook (2022)', publisher: 'OECD', url: 'https://www.oecd.org/en/topics/plastics.html' },
      { title: 'Plastic pollution', publisher: 'UN Environment Programme (UNEP)', url: 'https://www.unep.org/plastic-pollution' },
      { title: 'Aluminium recycling', publisher: 'International Aluminium Institute', url: 'https://international-aluminium.org/' },
      { title: 'Lagos Waste Management Authority (Blue Box programme)', publisher: 'LAWMA', url: 'https://lawma.gov.ng/' },
      { title: 'National Environmental Standards and Regulations Enforcement Agency', publisher: 'NESREA (Nigeria)', url: 'https://nesrea.gov.ng/' },
    ],
    reviewStatus: 'draft',
  },

  // ───────────────────────────────────────────────────────────── ENERGY
  {
    id: 'energy',
    title: 'Energy Conservation',
    shortTitle: 'Saving energy',
    accent: '#d9a400',
    tagline: 'Switch off, save power, breathe cleaner air.',
    keywords: [
      'light', 'lights', 'bulb', 'bulbs', 'fan', 'fans', 'electricity', 'power', 'energy', 'nepa',
      'generator', 'gen', 'fuel', 'diesel', 'petrol', 'solar', 'switch', 'socket', 'charger', 'ac',
      'air conditioner', 'computer', 'laptop', 'battery', 'light bulb', 'led',
    ],
    examples: [
      'Lights and fans stay on in empty classrooms after school.',
      'The school generator runs all day, even when few rooms are in use.',
      'Old yellow bulbs are used in every classroom.',
    ],
    keyIdea: {
      name: 'Switch off, swap, use daylight',
      points: [
        'Switch off lights, fans and computers when a room is empty.',
        'Swap old bulbs for LEDs, which use far less power.',
        'Use daylight: open curtains and windows before switching lights on.',
        'Unplug chargers when they are not charging anything.',
      ],
    },
    learn: {
      younger: [
        { heading: 'Where does electricity come from?', body: 'Electricity can come from the grid, a generator or solar panels. Generators burn petrol or diesel, which costs money and makes smoky air.' },
        { heading: 'Switch it off!', body: 'If nobody is in a room, the lights and fans do not need to be on. Being the "switch-off helper" for your class saves power every single day.' },
        { heading: 'Super bulbs', body: 'LED bulbs give the same bright light as old bulbs but use much less electricity, and they last for years.' },
      ],
      older: [
        { heading: 'Measuring energy', body: 'Power is measured in watts (W). Energy used = power × time. A 40 W fan left on for 5 hours uses 200 watt-hours, or 0.2 kilowatt-hours (kWh). Electricity bills are charged per kWh.' },
        { heading: 'Energy in Nigeria', body: 'Many Nigerian homes and schools rely on generators because grid power is unreliable. Nigeria has one of the largest numbers of people without electricity access in the world. Saving energy reduces fuel costs, noise and fumes.' },
        { heading: 'Efficiency', body: 'LED bulbs use at least 75% less energy than old incandescent bulbs and can last up to 25 times longer. Using daylight and switching off are free ways to save.' },
        { heading: 'Generator safety', body: 'Generator exhaust contains carbon monoxide, an invisible gas that can kill. Generators must never run indoors or near windows. Students should never refuel or start a generator.' },
      ],
    },
    facts: [
      { text: 'LED bulbs use at least 75% less energy and last up to 25 times longer than incandescent bulbs.', sourceIndex: 0 },
      { text: 'Hundreds of millions of people still live without electricity, most of them in sub-Saharan Africa.', sourceIndex: 1 },
      { text: 'Generator exhaust contains carbon monoxide, which is poisonous. Never run a generator indoors.', sourceIndex: 2 },
    ],
    investigate: [
      { id: 'what', question: 'What is using energy when it is not needed?', options: ['Lights', 'Fans or AC', 'Computers / chargers', 'The generator'], why: 'Knowing which devices waste power helps you target the biggest savings.' },
      { id: 'when', question: 'When is it left on?', options: ['During break', 'After school', 'When the sun is bright', 'All the time'], why: 'Timing shows when a reminder or a switch-off helper is needed.' },
      { id: 'power', question: 'Where does your school’s power come from?', options: ['Grid (PHCN/DisCo)', 'Generator', 'Solar', 'A mix'], why: 'Generators cost fuel, so savings there are easy to see.' },
      { id: 'bulbs', question: 'What kind of bulbs do you see?', options: ['Long tubes', 'Yellow round bulbs', 'White LED bulbs', 'Not sure'], why: 'Old bulbs are a chance to suggest LEDs to the school.' },
    ],
    causes: ['No one is responsible for switching off', 'Switches are far from the door', 'Old, inefficient bulbs', 'Curtains closed, so lights are used in daytime'],
    effects: ['Higher electricity bills and fuel costs', 'More generator noise and fumes', 'More greenhouse gas from burning fuel', 'Devices wearing out faster'],
    quiz: [
      { question: 'A 40 W fan runs for 5 hours. How much energy does it use?', options: ['45 Wh', '200 Wh', '8 Wh', '400 Wh'], correctAnswer: 1, explanation: 'Energy = power × time = 40 W × 5 h = 200 Wh (0.2 kWh).', difficulty: 'hard' },
      { question: 'Which bulb uses the least electricity for the same light?', options: ['Old yellow bulb', 'LED bulb', 'Candle', 'They are all the same'], correctAnswer: 1, explanation: 'LEDs use at least 75% less energy than old incandescent bulbs.', difficulty: 'easy' },
      { question: 'Where should a generator NEVER be run?', options: ['Outside', 'Indoors', 'Far from windows', 'In an open yard'], correctAnswer: 1, explanation: 'Generator fumes contain carbon monoxide, which is deadly indoors.', difficulty: 'easy' },
    ],
    plans: [
      {
        id: 'switch-off-squad',
        title: 'Switch-Off Squad',
        summary: 'Do an energy audit of empty rooms, set up switch-off helpers and reminders, then audit again.',
        difficulty: 'easy',
        time: '2 weeks',
        team: 'A class with a teacher',
        materials: ['Audit sheet (room, lights on, fans on)', 'Card for "Last one out, switch off!" signs', 'Tape', 'A rota of helpers'],
        steps: [
          'With a teacher, check empty rooms during break or after school on 3 days.',
          'Count lights and fans left on with nobody in the room. Enter the "before" average.',
          'Make signs for each light switch: "Last one out, switch off!"',
          'Choose a switch-off helper in each class for each week.',
          'After one week, repeat the audit for 3 days and enter the "after" average.',
          'Share your results with the principal.',
        ],
        safety: ['Only use normal wall switches. Never touch sockets, wires or the fuse box.', 'Never go near the generator.'],
        metricIds: ['devices_left_on'],
      },
      {
        id: 'daylight-first',
        title: 'Daylight First',
        summary: 'Open curtains and windows first and only switch on the lights you need. Count lights used in daytime.',
        difficulty: 'easy',
        time: '1 week',
        team: 'One class',
        materials: ['Notebook', 'A simple class chart'],
        steps: [
          'For 3 sunny mornings, count how many lights are on in your classroom.',
          'Agree a class rule: curtains open first, then only switch on lights in dark corners.',
          'Count again for 3 sunny mornings.',
        ],
        safety: ['Keep windows safe: an adult opens any high or heavy windows.'],
        metricIds: ['devices_left_on'],
      },
    ],
    metrics: [
      { id: 'devices_left_on', label: 'Lights and fans on in empty rooms (per check)', unit: 'devices', howToMeasure: 'Check the same rooms at the same time of day. Count lights and fans on with nobody inside. Average over 3 days.', betterWhen: 'lower', estimate: { label: 'Energy saved per school term', multiplyBy: 9.6, unit: 'kWh', basis: 'Assumes each light or fan uses about 40 W and was left on 4 hours a day: 40 W × 4 h = 0.16 kWh a day, × 60 school days.' } },
    ],
    safety: [...COMMON_SAFETY, 'Never touch sockets, wires, fuse boxes, solar panels or generators.'],
    relatedTopics: [
      { label: 'Primary 5 Technology: forms of energy', query: 'Primary 5 Technology Energy Software' },
      { label: 'Primary 6 Basic Science: electricity and energy conservation', query: 'Primary 6 Basic Science Electricity Energy' },
      { label: 'JSS 2 Basic Science: work, energy and power', query: 'JSS 2 Basic Science Periodic Table Body Systems Energy' },
    ],
    sources: [
      { title: 'LED Lighting', publisher: 'US Department of Energy, Energy Saver', url: 'https://www.energy.gov/energysaver/led-lighting' },
      { title: 'Tracking SDG 7: The Energy Progress Report', publisher: 'IEA, IRENA, UNSD, World Bank, WHO', url: 'https://trackingsdg7.esmap.org/' },
      { title: 'Carbon monoxide poisoning: generator safety', publisher: 'US Centers for Disease Control and Prevention', url: 'https://www.cdc.gov/carbon-monoxide/' },
      { title: 'Goal 7: Affordable and clean energy', publisher: 'United Nations', url: 'https://sdgs.un.org/goals/goal7' },
    ],
    reviewStatus: 'draft',
  },

  // ───────────────────────────────────────────────────────────── CONSUMPTION
  {
    id: 'consumption',
    title: 'Responsible Consumption',
    shortTitle: 'Buy & use wisely',
    accent: '#9b59b6',
    tagline: 'Use what we need, care for what we have.',
    keywords: [
      'buy', 'buying', 'shop', 'shopping', 'nylon', 'bag', 'bags', 'single-use', 'disposable', 'straw',
      'styrofoam', 'takeaway', 'pack', 'packaging', 'reuse', 'reusable', 'repair', 'broken', 'new',
      'uniform', 'textbook', 'books', 'share', 'sharing', 'money', 'spend', 'cup', 'spoon',
      'every day', 'passed on', 'single use', 'throwaway', 'instead of',
    ],
    examples: [
      'Every snack in the school shop is sold in a new nylon bag.',
      'Students buy a new plastic bottle of water every day.',
      'Old textbooks and uniforms are thrown away instead of passed on.',
    ],
    keyIdea: {
      name: 'Think before you take',
      points: [
        'Do I really need it?',
        'Can I reuse, borrow or share instead of buying new?',
        'Can it be repaired?',
        'Can I choose the option with less packaging?',
      ],
    },
    learn: {
      younger: [
        { heading: 'What is consumption?', body: 'Consumption means using things up: food, water, paper, clothes and toys. Everything we use came from the Earth and took energy to make.' },
        { heading: 'Single-use things', body: 'Some things are used once and thrown away, like nylon bags, straws and plastic spoons. Using a lunch box and a refillable bottle means less rubbish every day.' },
        { heading: 'Share and repair', body: 'A torn bag can be stitched. Books you have finished can go to a younger child. Sharing and repairing are super powers!' },
      ],
      older: [
        { heading: 'Sustainable Development Goal 12', body: 'SDG 12 is about "responsible consumption and production": using natural resources efficiently and cutting waste. It applies to factories and governments, but also to the choices of schools and families.' },
        { heading: 'Hidden costs', body: 'Every product has a life cycle: raw materials, manufacturing, transport, use and disposal. A cheap single-use item can carry a big hidden cost in pollution. Choosing durable, reusable items spreads that cost over many uses.' },
        { heading: 'Overshoot', body: 'Researchers estimate that humanity uses natural resources faster than the Earth can renew them. Using less and reusing more helps close that gap.' },
        { heading: 'Make a change stick', body: 'Changing habits works best when the better choice is also the easy choice: refill points for water, a book swap shelf, or a "bring your own container" day at the school shop.' },
      ],
    },
    facts: [
      { text: 'SDG 12 asks the world to substantially reduce waste through prevention, reduction, recycling and reuse by 2030.', sourceIndex: 0 },
      { text: 'The Global Footprint Network estimates humanity uses resources as if we had about 1.7 Earths.', sourceIndex: 1 },
      { text: 'UNEP reports the world produces around 400 million tonnes of plastic waste every year.', sourceIndex: 2 },
    ],
    investigate: [
      { id: 'what', question: 'What gets used once and thrown away most?', options: ['Nylon bags', 'Plastic bottles / sachets', 'Plastic cups and spoons', 'Paper'], why: 'The most common item is where a change makes the biggest difference.' },
      { id: 'why', question: 'Why do people use it?', options: ['It is free or cheap', 'There is no other choice', 'Habit', 'Not sure'], why: 'If there is no alternative, your solution needs to provide one.' },
      { id: 'alt', question: 'What could be used instead?', options: ['Reusable bottle', 'Lunch box', 'Cloth or woven bag', 'Sharing / borrowing'], why: 'A good solution swaps a wasteful habit for an easy better one.' },
      { id: 'who', question: 'Who decides what is sold or used?', options: ['School shop owner', 'Parents', 'Students', 'Teachers / principal'], why: 'You need the decision-makers on your side.' },
    ],
    causes: ['Single-use items are cheap and convenient', 'No refill or reuse options', 'Habit and advertising', 'Not knowing the hidden costs'],
    effects: ['More litter and waste', 'Money spent again and again', 'Resources used faster than they can be replaced', 'Pollution from making and throwing away goods'],
    quiz: [
      { question: 'What is a "single-use" item?', options: ['Something used once then thrown away', 'Something used by one person', 'Something very strong', 'Something made by hand'], correctAnswer: 0, explanation: 'Single-use items, like nylon bags and straws, are used once and thrown away.', difficulty: 'easy' },
      { question: 'Which is the most responsible choice for daily drinking water at school?', options: ['A new bottle every day', 'A refillable bottle', 'Two sachets every break', 'No water at all'], correctAnswer: 1, explanation: 'A refillable bottle can replace hundreds of single-use bottles. Stay hydrated!', difficulty: 'easy' },
      { question: 'Which question should you ask before buying something?', options: ['Is it shiny?', 'Do I really need it?', 'Is it the biggest?', 'Will my friends see it?'], correctAnswer: 1, explanation: 'Thinking about need first is the heart of responsible consumption.', difficulty: 'easy' },
    ],
    plans: [
      {
        id: 'bring-your-own',
        title: 'Bring Your Own week',
        summary: 'Count single-use items used by your class, run a "bring your own bottle and lunch box" week, then count again.',
        difficulty: 'easy',
        time: '2 weeks',
        team: 'One class with a teacher',
        materials: ['Tally sheet', 'Poster paper', 'A note to parents (written with your teacher)'],
        steps: [
          'For 3 days, count single-use bottles, sachets, nylon bags and plastic cutlery used by your class at break.',
          'Enter the daily average as your "before" number.',
          'With your teacher, send a note home asking families to send a refillable bottle and lunch box.',
          'Run Bring Your Own week with a class chart: a star for each reusable item used.',
          'Count single-use items again for 3 days and enter the "after" average.',
        ],
        safety: ['Make sure everyone can still drink water: nobody should go thirsty.', 'Be kind: some families cannot buy new containers. Reusing old clean ones counts!'],
        metricIds: ['single_use_items'],
      },
      {
        id: 'swap-shelf',
        title: 'Book & uniform swap shelf',
        summary: 'Set up a shelf where learners pass on books, uniforms and stationery they no longer need.',
        difficulty: 'medium',
        time: '3–4 weeks',
        team: 'Eco-club or prefects with a teacher',
        materials: ['A shelf, box or table', 'Labels', 'A simple record book'],
        steps: [
          'Ask the principal for permission and a place for the shelf.',
          'Announce it at assembly and to parents: clean, usable items only.',
          'Record each item given and each item taken.',
          'After 3 weeks, count how many items found a new owner.',
        ],
        safety: ['Only clean items in good condition.', 'An adult checks donations before they go on the shelf.'],
        metricIds: ['items_passed_on'],
      },
    ],
    metrics: [
      { id: 'single_use_items', label: 'Single-use items used by the class (per day)', unit: 'items', howToMeasure: 'Tally bottles, sachets, nylon bags and plastic cutlery at break for 3 days and average.', betterWhen: 'lower', estimate: { label: 'Single-use items avoided per term', multiplyBy: 60, unit: 'items', basis: 'Daily reduction × about 60 school days in a term.' } },
      { id: 'items_passed_on', label: 'Books, uniforms or stationery passed on', unit: 'items', howToMeasure: 'Count items taken from the swap shelf in your record book.', betterWhen: 'higher' },
    ],
    safety: COMMON_SAFETY,
    relatedTopics: [
      { label: 'JSS Social Studies: social environment and values', query: 'JSS 1 Social Studies Citizenship History' },
    ],
    sources: [
      { title: 'Goal 12: Responsible consumption and production', publisher: 'United Nations', url: 'https://sdgs.un.org/goals/goal12' },
      { title: 'Earth Overshoot Day', publisher: 'Global Footprint Network', url: 'https://overshoot.footprintnetwork.org/' },
      { title: 'Plastic pollution', publisher: 'UN Environment Programme (UNEP)', url: 'https://www.unep.org/plastic-pollution' },
    ],
    reviewStatus: 'draft',
  },

  // ───────────────────────────────────────────────────────────── GREEN SCHOOL
  {
    id: 'green-school',
    title: 'Sustainable School Practices',
    shortTitle: 'Green school',
    accent: '#16a085',
    tagline: 'Make our school a greener, cleaner, healthier place.',
    keywords: [
      '~school', '~classroom', '~class', 'disorganised', 'disorganized', 'untidy', 'tree', 'trees', 'garden',
      'plant', 'plants', 'shade', 'hot', 'heat', 'eco', 'club', 'compound', 'erosion', 'soil', 'grass',
      'green', 'clean-up', 'environment', 'sustainable', 'sustainability', 'climate',
    ],
    examples: [
      'The school compound has no trees and classrooms get very hot.',
      'There is no eco-club or plan to look after the environment.',
      'The classroom is untidy and materials are wasted or lost.',
    ],
    keyIdea: {
      name: 'Review, plan, act, check, share',
      points: [
        'Review: survey your school to find what needs to change.',
        'Plan: choose a few clear goals with your teacher.',
        'Act: do the work together, safely.',
        'Check: measure again to see what improved.',
        'Share: tell the school community what you achieved.',
      ],
    },
    learn: {
      younger: [
        { heading: 'A green school', body: 'A green school looks after the Earth. It has clean grounds, trees for shade, bins for sorting, and children who switch off lights and turn off taps.' },
        { heading: 'Trees are friends', body: 'Trees give shade, clean the air, hold soil in place and give homes to birds and insects. Planting and caring for a tree is a gift for years to come.' },
        { heading: 'Tidy and ready', body: 'When a classroom is organised, we lose fewer things and waste less. Everyone can help keep it tidy.' },
      ],
      older: [
        { heading: 'Whole-school approach', body: 'UNESCO encourages every school to become a "green school", where sustainability is part of lessons, buildings, grounds and community life. The Eco-Schools programme gives schools a seven-step method starting with an eco-committee and an environmental review.' },
        { heading: 'Trees and climate', body: 'Trees take in carbon dioxide as they grow and cool the air around them with shade and water vapour. In northern Nigeria, the Great Green Wall programme plants trees to slow desert spread. Choosing the right tree for the place, and caring for it, matters more than planting many and losing them.' },
        { heading: 'Organisation saves resources', body: 'A well-organised classroom reduces waste: labelled shelves mean fewer lost books, a scrap-paper box reuses paper, and shared supplies last longer.' },
        { heading: 'Monitoring', body: 'Good projects measure before and after. An "eco-checklist" turns a vague goal like "greener school" into things you can count and improve.' },
      ],
    },
    facts: [
      { text: 'UNESCO’s Greening Education Partnership aims for schools to become green schools that teach and practise sustainability.', sourceIndex: 0 },
      { text: 'The Eco-Schools programme follows seven steps, starting with an eco-committee and an environmental review.', sourceIndex: 1 },
      { text: 'Nigeria’s National Agency for the Great Green Wall works to restore land in northern states by planting trees.', sourceIndex: 2 },
    ],
    investigate: [
      { id: 'what', question: 'What would make your school greener?', options: ['More trees / shade', 'A cleaner compound', 'A tidier classroom', 'An eco-club'], why: 'Choose one clear target first. You can do more later.' },
      { id: 'where', question: 'Where is the biggest problem?', options: ['Classroom', 'Playground / compound', 'Toilets', 'School shop / canteen'], why: 'A focused area is easier to measure and improve.' },
      { id: 'who', question: 'Who would need to agree?', options: ['Class teacher', 'Principal / head teacher', 'Parents', 'Community leaders'], why: 'Real change in a school needs permission and support.' },
      { id: 'already', question: 'Is anything already being done?', options: ['Nothing yet', 'Cleaning days', 'A school garden', 'Not sure'], why: 'Building on what exists is faster than starting from zero.' },
    ],
    causes: ['No one is responsible for the environment', 'No plan or checklist', 'Lack of tools, bins or seedlings', 'Habits nobody has questioned'],
    effects: ['Hot, uncomfortable classrooms', 'Waste of materials and money', 'Erosion and dust where there are no plants', 'Missed chances to learn by doing'],
    quiz: [
      { question: 'What is the FIRST step in making a green school plan?', options: ['Buy lots of things', 'Review the school to find what needs to change', 'Plant 100 trees at once', 'Give out prizes'], correctAnswer: 1, explanation: 'Start with a review. Evidence shows where to act first.', difficulty: 'easy' },
      { question: 'Which of these is a benefit of trees in a school compound?', options: ['They make classrooms hotter', 'They give shade and hold soil', 'They block all wind forever', 'They use electricity'], correctAnswer: 1, explanation: 'Trees cool the area, hold soil and support wildlife.', difficulty: 'easy' },
      { question: 'Why measure before and after a project?', options: ['To show if it really worked', 'To make it take longer', 'Because it looks nice', 'It is not needed'], correctAnswer: 0, explanation: 'Measuring turns a good feeling into real evidence of impact.', difficulty: 'medium' },
    ],
    plans: [
      {
        id: 'eco-audit',
        title: 'Eco-checklist audit',
        summary: 'Score your school on a 10-point eco-checklist, fix two items, and score it again.',
        difficulty: 'easy',
        time: '2–3 weeks',
        team: 'An eco-club or class with a teacher',
        materials: ['The ThinkBox eco-checklist (below)', 'Clipboard or notebook', 'Pen'],
        steps: [
          'Walk around the school with a teacher and score 1 point for each item that is true: (1) labelled bins in main areas, (2) bins emptied regularly, (3) no litter in the compound, (4) no dripping taps, (5) lights off in empty rooms, (6) a scrap-paper box in class, (7) at least one shady tree or garden, (8) handwashing point with soap, (9) eco rules displayed, (10) someone responsible for the environment.',
          'Enter the "before" score out of 10.',
          'Choose two items your team can improve and plan how (use another ImpactLab guide for ideas).',
          'Carry out your two improvements with permission.',
          'Score the checklist again and enter the "after" score.',
          'Present the results at assembly.',
        ],
        safety: ['Stay inside the school compound.', 'Check in with your teacher before visiting any area.'],
        metricIds: ['eco_score'],
      },
      {
        id: 'tree-guardians',
        title: 'Tree Guardians',
        summary: 'Plant and look after seedlings in the school compound, recording how many survive.',
        difficulty: 'medium',
        time: '1 term',
        team: 'A class with a teacher and groundskeeper',
        materials: ['Seedlings suited to your area (ask a local nursery or forestry office)', 'Small spade', 'Water', 'Sticks and old net or crates to protect seedlings', 'Name tags'],
        steps: [
          'Ask the principal for permission and a planting spot away from buildings, pipes and wires.',
          'Choose native or local trees that suit your area with help from an adult.',
          'Plant at the start of the rainy season if possible. Protect each seedling from goats and feet.',
          'Give each seedling a name tag and a guardian group.',
          'Water when it is dry and check weekly. Record how many are alive each month.',
        ],
        safety: ['Adults dig large holes. Wear shoes and gloves.', 'Watch for snakes, scorpions and ants in long grass. Tell an adult if you see one.'],
        metricIds: ['trees_alive'],
      },
      {
        id: 'class-organise',
        title: 'Organised Classroom makeover',
        summary: 'Sort, label and set up a scrap-paper box so fewer materials are lost or wasted.',
        difficulty: 'easy',
        time: '1 week',
        team: 'One class',
        materials: ['Old boxes for storage', 'Labels and markers', 'A scrap-paper box'],
        steps: [
          'Count how many items end up in the lost-property pile or bin in a week (pens, books, paper).',
          'Sort shelves and label boxes for books, stationery and scrap paper.',
          'Agree class jobs for keeping each area tidy.',
          'After one week, count lost or wasted items again.',
        ],
        safety: ['Lift heavy boxes in pairs.', 'An adult moves cupboards or shelves.'],
        metricIds: ['items_lost'],
      },
    ],
    metrics: [
      { id: 'eco_score', label: 'Eco-checklist score', unit: 'points (out of 10)', howToMeasure: 'Score 1 point for each of the 10 checklist items that is true for your school.', betterWhen: 'higher' },
      { id: 'trees_alive', label: 'Seedlings alive and growing', unit: 'trees', howToMeasure: 'Count living seedlings at your monthly check.', betterWhen: 'higher' },
      { id: 'items_lost', label: 'Items lost or wasted in a week', unit: 'items', howToMeasure: 'Count items in the lost-property pile or thrown away in one week.', betterWhen: 'lower' },
    ],
    safety: COMMON_SAFETY,
    relatedTopics: [
      { label: 'Primary 4 Basic Science: plants and environmental cleanliness', query: 'Primary 4 Basic Science Digestive System Plants' },
      { label: 'SS 3 Biology: environmental conservation', query: 'SS 3 Biology Genetics Mendel DNA Variation Evolution Conservation' },
    ],
    sources: [
      { title: 'Greening Education Partnership', publisher: 'UNESCO', url: 'https://www.unesco.org/en/sustainable-development/education/greening-future' },
      { title: 'Eco-Schools: the seven steps', publisher: 'Foundation for Environmental Education', url: 'https://www.ecoschools.global/how-does-it-work' },
      { title: 'National Agency for the Great Green Wall', publisher: 'Federal Government of Nigeria', url: 'https://nggwa.gov.ng/' },
      { title: 'Goal 4.7: Education for sustainable development', publisher: 'United Nations', url: 'https://sdgs.un.org/goals/goal4' },
    ],
    reviewStatus: 'draft',
  },
];

export const GUIDES_BY_ID = Object.fromEntries(IMPACT_GUIDES.map((g) => [g.id, g])) as Record<ImpactAreaId, ImpactGuide>;

export const getGuide = (id: ImpactAreaId): ImpactGuide => GUIDES_BY_ID[id];

export const isImpactAreaId = (value: unknown): value is ImpactAreaId =>
  typeof value === 'string' && value in GUIDES_BY_ID;
