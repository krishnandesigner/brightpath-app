import type { ActivityMeta, ActivityQuestion, MatchPair, OrderItem } from './chapter1Activities';

export const C1T2C3_ACTIVITIES: ActivityMeta[] = [
  { id: 'c1t2c3-getsetgo-sky', badge: 'Warm-up', title: 'In the Sky?', subtitle: 'Tick the things you see in the sky', type: 'mcq', bgColor: '#ECF4FD', accentColor: '#567996', countLabel: '6 Qs', emoji: '🌈' },
  { id: 'c1t2c3-a-tick', badge: 'A', title: 'Read and Answer', subtitle: 'King, queen & the little prince', type: 'mcq', bgColor: '#FEF9E6', accentColor: '#9A884A', countLabel: '3 Qs', emoji: '👑' },
  { id: 'c1t2c3-b-order', badge: 'B', title: 'Order the Story', subtitle: 'Number sentences 1 to 4', type: 'order', bgColor: '#F4F1FC', accentColor: '#7A739C', countLabel: '4 Steps', emoji: '🌙' },
  { id: 'c1t2c3-d-fill', badge: 'D', title: 'Choose the Right Word', subtitle: 'for · will · you · This · They', type: 'mcq', bgColor: '#EEF6F1', accentColor: '#4E8A6E', countLabel: '5 Qs', emoji: '✏️' },
  { id: 'c1t2c3-e-plurals', badge: 'E', title: 'Add -s (Many Words)', subtitle: 'Change 9 one words to many words', type: 'mcq', bgColor: '#FEF2E8', accentColor: '#C46A2C', countLabel: '9 Qs', emoji: '🐥' },
  { id: 'c1t2c3-f-one-many', badge: 'F', title: 'One and Many', subtitle: 'lamps · flower · trees · toys · kites · mug', type: 'mcq', bgColor: '#F9F2EC', accentColor: '#9E7F6B', countLabel: '6 Qs', emoji: '🪁' },
  { id: 'c1t2c3-g-rhymes', badge: 'G', title: 'Rhyming Words', subtitle: 'bat/hat/cat · boat/coat/goat · brown/frown/crown', type: 'mcq', bgColor: '#ECF4FD', accentColor: '#567996', countLabel: '3 Qs', emoji: '🎵' },
  { id: 'c1t2c3-h-actions', badge: 'H', title: 'Action Words (1–7)', subtitle: 'Match numbers 1–7 to the playground actions', type: 'match', bgColor: '#EEF6F1', accentColor: '#4E8A6E', countLabel: '7 Pairs', emoji: '🤸' },
  { id: 'c1t2c3-i-tick', badge: 'I', title: 'Correct Action Words', subtitle: 'fish · wind · duck · sun', type: 'mcq', bgColor: '#FEF9E6', accentColor: '#9A884A', countLabel: '4 Qs', emoji: '☀️' },
  { id: 'c1t2c3-j-odd-action', badge: 'J', title: 'Which Action Cannot It Do?', subtitle: 'baby · bird · dog · monkey', type: 'mcq', bgColor: '#F4F1FC', accentColor: '#7A739C', countLabel: '4 Qs', emoji: '🐒' },
  { id: 'c1t2c3-m-routine', badge: 'M', title: 'Before or After School?', subtitle: 'Sort your daily routine', type: 'mcq', bgColor: '#FEF2E8', accentColor: '#C46A2C', countLabel: '6 Qs', emoji: '⏰' },
  { id: 'c1t2c3-n-fruits', badge: 'N', title: 'Fruit Puzzle Words', subtitle: 'Spot all 6 fruits from the crossword', type: 'mcq', bgColor: '#EEF6F1', accentColor: '#4E8A6E', countLabel: '6 Qs', emoji: '🥭' },
  { id: 'c1t2c3-o-healthy', badge: 'O', title: 'Every Day or Sometimes?', subtitle: 'E = every day · S = sometimes', type: 'mcq', bgColor: '#ECF4FD', accentColor: '#567996', countLabel: '9 Qs', emoji: '🥛' },
];

export const C1T2C3_STORY_ORDER_ITEMS: OrderItem[] = [
  { id: 'pw3', text: 'The prince can see the moon in the dish.', correctPosition: 3 },
  { id: 'pw1', text: 'The queen gets water in a dish.', correctPosition: 1 },
  { id: 'pw4', text: 'The prince is very happy.', correctPosition: 4 },
  { id: 'pw2', text: 'She puts the dish near the window.', correctPosition: 2 },
];

export const C1T2C3_ACTION_MATCH_PAIRS: MatchPair[] = [
  { id: 'pa1', left: '1️⃣ Number 1', right: 'skip' },
  { id: 'pa2', left: '2️⃣ Number 2', right: 'jump' },
  { id: 'pa3', left: '3️⃣ Number 3', right: 'walk' },
  { id: 'pa4', left: '4️⃣ Number 4', right: 'wash' },
  { id: 'pa5', left: '5️⃣ Number 5', right: 'read' },
  { id: 'pa6', left: '6️⃣ Number 6', right: 'kick' },
  { id: 'pa7', left: '7️⃣ Number 7', right: 'climb' },
];

export const C1T2C3_QUESTIONS: Record<string, ActivityQuestion[]> = {
  'c1t2c3-getsetgo-sky': [
    { id: 'c1t2c3-gs1', sectionLabel: 'Get Set, Go!', prompt: 'Do you see a RAINBOW in the sky?', visualEmoji: '🌈', imageUrl: '/images/c1-prince-sky.jpg', options: ['✓ Yes (In the sky)', '✗ No'], correctIndex: 0, explanation: 'Yes — rainbows shine in the sky!', xp: 10 },
    { id: 'c1t2c3-gs2', sectionLabel: 'Get Set, Go!', prompt: 'Do you see a KITE in the sky?', visualEmoji: '🪁', imageUrl: '/images/c1-prince-sky.jpg', options: ['✓ Yes (In the sky)', '✗ No'], correctIndex: 0, explanation: 'Yes — kites fly high in the sky!', xp: 10 },
    { id: 'c1t2c3-gs3', sectionLabel: 'Get Set, Go!', prompt: 'Do you see a BOTTLE in the sky?', visualEmoji: '🧴', imageUrl: '/images/c1-prince-sky.jpg', options: ['✓ Yes (In the sky)', '✗ No'], correctIndex: 1, explanation: 'No — the bottle is lying on the beach sand.', xp: 10 },
    { id: 'c1t2c3-gs4', sectionLabel: 'Get Set, Go!', prompt: 'Do you see a BOAT in the sky?', visualEmoji: '⛵', imageUrl: '/images/c1-prince-sky.jpg', options: ['✓ Yes (In the sky)', '✗ No'], correctIndex: 1, explanation: 'No — boats belong on water/the beach, not in the sky.', xp: 10 },
    { id: 'c1t2c3-gs5', sectionLabel: 'Get Set, Go!', prompt: 'Do you see an AEROPLANE in the sky?', visualEmoji: '✈️', imageUrl: '/images/c1-prince-sky.jpg', options: ['✓ Yes (In the sky)', '✗ No'], correctIndex: 0, explanation: 'Yes — aeroplanes fly across the sky!', xp: 10 },
    { id: 'c1t2c3-gs6', sectionLabel: 'Get Set, Go!', prompt: 'Do you see CLOUDS in the sky?', visualEmoji: '☁️', imageUrl: '/images/c1-prince-sky.jpg', options: ['✓ Yes (In the sky)', '✗ No'], correctIndex: 0, explanation: 'Yes — clouds float in the sky!', xp: 10 },
  ],

  'c1t2c3-a-tick': [
    { id: 'c1t2c3-a1', sectionLabel: 'A · Read and Answer', prompt: 'What do the king and the queen have for dinner?', visualEmoji: '🍽️', imageUrl: '/images/c1-prince-dinner.jpg', options: ['ice cream and dosa', 'puris, fruits and sweets'], correctIndex: 1, explanation: 'They have puris, fruits, and sweets for dinner.', xp: 10 },
    { id: 'c1t2c3-a2', sectionLabel: 'A · Read and Answer', prompt: 'Who does not want to eat?', visualEmoji: '👑', imageUrl: '/images/c1-prince-sad.jpg', options: ['the prince', 'the king'], correctIndex: 0, explanation: 'The little prince is sad and says he does not want to eat.', xp: 10 },
    { id: 'c1t2c3-a3', sectionLabel: 'A · Read and Answer', prompt: 'What does the prince want?', visualEmoji: '🌕', imageUrl: '/images/c1-prince-moon.jpg', options: ['fruits and puris', 'the moon'], correctIndex: 1, explanation: 'The prince points out the window and asks for the moon to play with!', xp: 10 },
  ],

  'c1t2c3-d-fill': [
    { id: 'c1t2c3-d1', sectionLabel: 'D · Fill in the Blanks', prompt: 'The prince asks ______ the moon.', visualEmoji: '🌕', options: ['for', 'to'], correctIndex: 0, explanation: 'The prince asks for the moon.', xp: 10 },
    { id: 'c1t2c3-d2', sectionLabel: 'D · Fill in the Blanks', prompt: 'The king ______ eat fruits and puris.', visualEmoji: '👑', options: ['be', 'will'], correctIndex: 1, explanation: 'The king will eat fruits and puris.', xp: 10 },
    { id: 'c1t2c3-d3', sectionLabel: 'D · Fill in the Blanks', prompt: 'Do ______ like to play cricket?', visualEmoji: '🏏', options: ['me', 'you'], correctIndex: 1, explanation: 'Do you like to play cricket?', xp: 10 },
    { id: 'c1t2c3-d4', sectionLabel: 'D · Fill in the Blanks', prompt: '______ frock is pretty.', visualEmoji: '👗', options: ['What', 'This'], correctIndex: 1, explanation: 'This frock is pretty.', xp: 10 },
    { id: 'c1t2c3-d5', sectionLabel: 'D · Fill in the Blanks', prompt: '______ went to the zoo with Grandma.', visualEmoji: '🦒', options: ['Them', 'They'], correctIndex: 1, explanation: 'They went to the zoo with Grandma.', xp: 10 },
  ],

  'c1t2c3-e-plurals': [
    { id: 'c1t2c3-e1', sectionLabel: 'E · Add -s', prompt: 'one nut → many ______', visualEmoji: '🥜', options: ['nuts', 'nut', 'nutes'], correctIndex: 0, explanation: 'nut → nuts', xp: 10 },
    { id: 'c1t2c3-e2', sectionLabel: 'E · Add -s', prompt: 'one fruit → many ______', visualEmoji: '🍎', options: ['fruits', 'fruit', 'fruites'], correctIndex: 0, explanation: 'fruit → fruits', xp: 10 },
    { id: 'c1t2c3-e3', sectionLabel: 'E · Add -s', prompt: 'one balloon → many ______', visualEmoji: '🎈', options: ['balloons', 'balloon', 'balloones'], correctIndex: 0, explanation: 'balloon → balloons', xp: 10 },
    { id: 'c1t2c3-e4', sectionLabel: 'E · Add -s', prompt: 'one pen → many ______', visualEmoji: '🖊️', options: ['pens', 'pen', 'penes'], correctIndex: 0, explanation: 'pen → pens', xp: 10 },
    { id: 'c1t2c3-e5', sectionLabel: 'E · Add -s', prompt: 'one car → many ______', visualEmoji: '🚗', options: ['cars', 'car', 'cares'], correctIndex: 0, explanation: 'car → cars', xp: 10 },
    { id: 'c1t2c3-e6', sectionLabel: 'E · Add -s', prompt: 'one girl → many ______', visualEmoji: '👧', options: ['girls', 'girl', 'girles'], correctIndex: 0, explanation: 'girl → girls', xp: 10 },
    { id: 'c1t2c3-e7', sectionLabel: 'E · Add -s', prompt: 'one frog → many ______', visualEmoji: '🐸', options: ['frogs', 'frog', 'froges'], correctIndex: 0, explanation: 'frog → frogs', xp: 10 },
    { id: 'c1t2c3-e8', sectionLabel: 'E · Add -s', prompt: 'one bag → many ______', visualEmoji: '🎒', options: ['bags', 'bag', 'bages'], correctIndex: 0, explanation: 'bag → bags', xp: 10 },
    { id: 'c1t2c3-e9', sectionLabel: 'E · Add -s', prompt: 'one toy → many ______', visualEmoji: '🧸', options: ['toys', 'toy', 'toyes'], correctIndex: 0, explanation: 'toy → toys', xp: 10 },
  ],

  'c1t2c3-f-one-many': [
    { id: 'c1t2c3-f1', sectionLabel: 'F · One and Many', prompt: 'one lamp, many ______', visualEmoji: '🪔', options: ['lamps', 'lamp'], correctIndex: 0, explanation: 'one lamp, many lamps', xp: 10 },
    { id: 'c1t2c3-f2', sectionLabel: 'F · One and Many', prompt: 'one ______ , many flowers', visualEmoji: '🌸', options: ['flower', 'flowers'], correctIndex: 0, explanation: 'one flower, many flowers', xp: 10 },
    { id: 'c1t2c3-f3', sectionLabel: 'F · One and Many', prompt: 'one tree, many ______', visualEmoji: '🌳', options: ['trees', 'tree'], correctIndex: 0, explanation: 'one tree, many trees', xp: 10 },
    { id: 'c1t2c3-f4', sectionLabel: 'F · One and Many', prompt: 'one toy, many ______', visualEmoji: '🧸', options: ['toys', 'toy'], correctIndex: 0, explanation: 'one toy, many toys', xp: 10 },
    { id: 'c1t2c3-f5', sectionLabel: 'F · One and Many', prompt: 'one kite, many ______', visualEmoji: '🪁', options: ['kites', 'kite'], correctIndex: 0, explanation: 'one kite, many kites', xp: 10 },
    { id: 'c1t2c3-f6', sectionLabel: 'F · One and Many', prompt: 'one ______ , many mugs', visualEmoji: '☕', options: ['mug', 'mugs'], correctIndex: 0, explanation: 'one mug, many mugs', xp: 10 },
  ],

  'c1t2c3-g-rhymes': [
    { id: 'c1t2c3-g1', sectionLabel: 'G · Rhyming Words', prompt: 'Which two words rhyme with “hat”?', visualEmoji: '🏏', options: ['bat and cat', 'boat and goat', 'brown and crown'], correctIndex: 0, explanation: 'bat, hat, cat!', xp: 10 },
    { id: 'c1t2c3-g2', sectionLabel: 'G · Rhyming Words', prompt: 'Which two words rhyme with “coat”?', visualEmoji: '⛵', options: ['boat and goat', 'bat and cat', 'brown and crown'], correctIndex: 0, explanation: 'boat, coat, goat!', xp: 10 },
    { id: 'c1t2c3-g3', sectionLabel: 'G · Rhyming Words', prompt: 'Which two words rhyme with “frown”?', visualEmoji: '👑', options: ['brown and crown', 'bat and cat', 'boat and goat'], correctIndex: 0, explanation: 'brown, frown, crown!', xp: 10 },
  ],

  'c1t2c3-i-tick': [
    { id: 'c1t2c3-i1', sectionLabel: 'I · Action Words', prompt: 'A fish ______ .', visualEmoji: '🐟', options: ['swims', 'flies'], correctIndex: 0, explanation: 'A fish swims in water.', xp: 10 },
    { id: 'c1t2c3-i2', sectionLabel: 'I · Action Words', prompt: 'The wind ______ .', visualEmoji: '💨', options: ['flies', 'blows'], correctIndex: 1, explanation: 'The wind blows.', xp: 10 },
    { id: 'c1t2c3-i3', sectionLabel: 'I · Action Words', prompt: 'A duck ______ .', visualEmoji: '🦆', options: ['climbs', 'quacks'], correctIndex: 1, explanation: 'A duck quacks.', xp: 10 },
    { id: 'c1t2c3-i4', sectionLabel: 'I · Action Words', prompt: 'The sun ______ .', visualEmoji: '☀️', options: ['laughs', 'shines'], correctIndex: 1, explanation: 'The sun shines brightly.', xp: 10 },
  ],

  'c1t2c3-j-odd-action': [
    { id: 'c1t2c3-j1', sectionLabel: 'J · Actions', prompt: 'Which action can a BABY NOT do?', visualEmoji: '👶', options: ['fly', 'cry', 'crawl', 'laugh'], correctIndex: 0, explanation: 'A baby can cry, crawl, and laugh — not fly!', xp: 10 },
    { id: 'c1t2c3-j2', sectionLabel: 'J · Actions', prompt: 'Which action can a BIRD NOT do?', visualEmoji: '🐦', options: ['read', 'fly', 'hop', 'sing'], correctIndex: 0, explanation: 'A bird can fly, hop, and sing — not read!', xp: 10 },
    { id: 'c1t2c3-j3', sectionLabel: 'J · Actions', prompt: 'Which action can a DOG NOT do?', visualEmoji: '🐶', options: ['write', 'bark', 'run', 'dig'], correctIndex: 0, explanation: 'A dog can bark, run, and dig — not write!', xp: 10 },
    { id: 'c1t2c3-j4', sectionLabel: 'J · Actions', prompt: 'Which action can a MONKEY NOT do?', visualEmoji: '🐒', options: ['draw', 'climb', 'swing', 'jump'], correctIndex: 0, explanation: 'A monkey can climb, swing, and jump — not draw!', xp: 10 },
  ],

  'c1t2c3-m-routine': [
    { id: 'c1t2c3-m1', sectionLabel: 'M · Daily Routine', prompt: '“brush” my teeth — when do you do this?', visualEmoji: '🪥', options: ['Before going to school', 'After coming back'], correctIndex: 0, explanation: 'We brush our teeth before going to school!', xp: 10 },
    { id: 'c1t2c3-m2', sectionLabel: 'M · Daily Routine', prompt: '“have a bath” — when do you do this?', visualEmoji: '🛁', options: ['Before going to school', 'After coming back'], correctIndex: 0, explanation: 'We have a bath before going to school!', xp: 10 },
    { id: 'c1t2c3-m3', sectionLabel: 'M · Daily Routine', prompt: '“eat breakfast” — when do you do this?', visualEmoji: '🥪', options: ['Before going to school', 'After coming back'], correctIndex: 0, explanation: 'We eat breakfast before going to school!', xp: 10 },
    { id: 'c1t2c3-m4', sectionLabel: 'M · Daily Routine', prompt: '“play” — when do you do this?', visualEmoji: '⚽', options: ['Before going to school', 'After coming back'], correctIndex: 1, explanation: 'We play after coming back from school!', xp: 10 },
    { id: 'c1t2c3-m5', sectionLabel: 'M · Daily Routine', prompt: '“study” — when do you do this?', visualEmoji: '📚', options: ['Before going to school', 'After coming back'], correctIndex: 1, explanation: 'We study/do homework after coming back from school!', xp: 10 },
    { id: 'c1t2c3-m6', sectionLabel: 'M · Daily Routine', prompt: '“watch television” — when do you do this?', visualEmoji: '📺', options: ['Before going to school', 'After coming back'], correctIndex: 1, explanation: 'We watch television after coming back from school!', xp: 10 },
  ],

  'c1t2c3-n-fruits': [
    { id: 'c1t2c3-n1', sectionLabel: 'N · Fruit Puzzle', prompt: 'M _ N G _ (king of fruits)', visualEmoji: '🥭', imageUrl: '/images/c1-prince-fruits.jpg', options: ['MANGO', 'MELON'], correctIndex: 0, explanation: 'MANGO!', xp: 10 },
    { id: 'c1t2c3-n2', sectionLabel: 'N · Fruit Puzzle', prompt: 'O R _ _ G _ (juicy round orange fruit)', visualEmoji: '🍊', imageUrl: '/images/c1-prince-fruits.jpg', options: ['ORANGE', 'ONION'], correctIndex: 0, explanation: 'ORANGE!', xp: 10 },
    { id: 'c1t2c3-n3', sectionLabel: 'N · Fruit Puzzle', prompt: 'S U G _ R C _ N E (sweet tall stick)', visualEmoji: '🎋', imageUrl: '/images/c1-prince-fruits.jpg', options: ['SUGARCANE', 'STRAWBERRY'], correctIndex: 0, explanation: 'SUGARCANE!', xp: 10 },
    { id: 'c1t2c3-n4', sectionLabel: 'N · Fruit Puzzle', prompt: 'A _ P _ E (red crunchy fruit)', visualEmoji: '🍎', imageUrl: '/images/c1-prince-fruits.jpg', options: ['APPLE', 'APRICOT'], correctIndex: 0, explanation: 'APPLE!', xp: 10 },
    { id: 'c1t2c3-n5', sectionLabel: 'N · Fruit Puzzle', prompt: 'P _ P _ Y _ (big yellow-green fruit)', visualEmoji: '🥭', imageUrl: '/images/c1-prince-fruits.jpg', options: ['PAPAYA', 'PEAR'], correctIndex: 0, explanation: 'PAPAYA!', xp: 10 },
    { id: 'c1t2c3-n6', sectionLabel: 'N · Fruit Puzzle', prompt: 'B _ N _ N _ (long yellow fruit)', visualEmoji: '🍌', imageUrl: '/images/c1-prince-fruits.jpg', options: ['BANANA', 'BERRY'], correctIndex: 0, explanation: 'BANANA!', xp: 10 },
  ],

  'c1t2c3-o-healthy': [
    { id: 'c1t2c3-o1', sectionLabel: 'O · Healthy Food', prompt: 'milk — Every day (E) or Sometimes (S)?', visualEmoji: '🥛', options: ['E — Every day', 'S — Sometimes'], correctIndex: 0, explanation: 'Milk helps build strong bones — have it every day!', xp: 10 },
    { id: 'c1t2c3-o2', sectionLabel: 'O · Healthy Food', prompt: 'fruit — Every day (E) or Sometimes (S)?', visualEmoji: '🍎', options: ['E — Every day', 'S — Sometimes'], correctIndex: 0, explanation: 'Fresh fruits keep us healthy — have them every day!', xp: 10 },
    { id: 'c1t2c3-o3', sectionLabel: 'O · Healthy Food', prompt: 'toffees — Every day (E) or Sometimes (S)?', visualEmoji: '🍬', options: ['E — Every day', 'S — Sometimes'], correctIndex: 1, explanation: 'Toffees have lots of sugar — enjoy them only sometimes!', xp: 10 },
    { id: 'c1t2c3-o4', sectionLabel: 'O · Healthy Food', prompt: 'dal — Every day (E) or Sometimes (S)?', visualEmoji: '🍲', options: ['E — Every day', 'S — Sometimes'], correctIndex: 0, explanation: 'Dal gives us strength and protein — have it every day!', xp: 10 },
    { id: 'c1t2c3-o5', sectionLabel: 'O · Healthy Food', prompt: 'rice — Every day (E) or Sometimes (S)?', visualEmoji: '🍚', options: ['E — Every day', 'S — Sometimes'], correctIndex: 0, explanation: 'Rice gives us energy — healthy everyday food!', xp: 10 },
    { id: 'c1t2c3-o6', sectionLabel: 'O · Healthy Food', prompt: 'curd — Every day (E) or Sometimes (S)?', visualEmoji: '🥣', options: ['E — Every day', 'S — Sometimes'], correctIndex: 0, explanation: 'Curd is cooling and healthy — great every day!', xp: 10 },
    { id: 'c1t2c3-o7', sectionLabel: 'O · Healthy Food', prompt: 'ice cream — Every day (E) or Sometimes (S)?', visualEmoji: '🍦', options: ['E — Every day', 'S — Sometimes'], correctIndex: 1, explanation: 'Ice cream is a sweet treat — only sometimes!', xp: 10 },
    { id: 'c1t2c3-o8', sectionLabel: 'O · Healthy Food', prompt: 'chocolates — Every day (E) or Sometimes (S)?', visualEmoji: '🍫', options: ['E — Every day', 'S — Sometimes'], correctIndex: 1, explanation: 'Chocolates are treats — only sometimes!', xp: 10 },
    { id: 'c1t2c3-o9', sectionLabel: 'O · Healthy Food', prompt: 'vegetables — Every day (E) or Sometimes (S)?', visualEmoji: '🥦', options: ['E — Every day', 'S — Sometimes'], correctIndex: 0, explanation: 'Vegetables keep us strong and fit — eat them every day!', xp: 10 },
  ],
};
