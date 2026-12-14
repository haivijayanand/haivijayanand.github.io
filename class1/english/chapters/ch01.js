/*
TOOL:    class1_english
FAMILY:  CBSE_REVISION / Class 1 English (Mridang)
VERSION: 1.0.0
DATE:    2026-12-08
CHAT:    Fill topic gaps in Class I-XII study explorers from NCERT books
CHANGES: 1.0.0 - all 9 chapters of Mridang (4 units), written from the NCERT 2026-27 text
*/
const E1 = (no, part, short, title, one, what, doo, facts, words, qa, quiz, extra) => G9.hum(Object.assign({ no, part, short, title, one, sec: [['What happens', what], ['Say it, do it', doo]], facts, terms: words, qa, quiz }, extra || {}));
const U1 = 'Unit 1 · My Family and Me', U2 = 'Unit 2 · Life Around Us', U3 = 'Unit 3 · Food', U4 = 'Unit 4 · Seasons';
E1(1, U1, 'Two little hands', 'Two Little Hands', 'An action rhyme about the parts of our body — hands clap, legs tap, eyes look, ears hear, nose smells and mouth eats — sung with actions.',
  '<ul><li>We have <b>two</b> hands, legs, eyes and ears, and <b>one</b> head, nose and mouth.</li><li>Each part has a job: hands clap, legs walk, eyes see, ears hear, nose smells and breathes, mouth eats.</li></ul>',
  '<ul><li>Sing the rhyme and do the actions.</li><li>Point to each body part and say its name in English and in your home language.</li><li>Sight words: <b>one</b>, <b>two</b>, <b>to</b>.</li></ul>',
  [['We see with our', 'eyes'], ['We hear with our', 'ears'], ['We smell with our', 'nose'], ['We clap with our', 'hands'], ['How many noses do we have?', 'one']],
  [['clap', 'hit hands together'], ['tap', 'hit lightly with the foot'], ['wide', 'fully open'], ['breathe', 'take in air']],
  [['What do your legs do in the rhyme?', 'go tap, tap, tap'], ['How many eyes do you have?', 'two']],
  [['We hear with our', ['ears', 'eyes', 'nose', 'hands'], 0, ''], ['How many mouths do we have?', ['one', 'two', 'three', 'four'], 0, '']],
  { match: { pairs: [['eyes', 'see'], ['ears', 'hear'], ['nose', 'smell'], ['legs', 'walk'], ['hands', 'clap'], ['mouth', 'eat']] } });
E1(2, U1, 'Greetings', 'Greetings', 'We greet people at different times of day — “Good morning”, “Good afternoon”, “Good evening” and “Good night” — and learn polite words like “Thank you” and “Sorry”.',
  '<ul><li>Morning → “Good morning”. Afternoon → “Good afternoon”. Evening → “Good evening”. Going to bed → “Good night”.</li><li>In our own languages we say Namaste, Vanakkam, Namaskar, Sat Sri Akal, and more.</li></ul>',
  '<ul><li>Greet your teacher and friends with the right greeting.</li><li>Polite words: please, thank you, sorry, welcome.</li><li>Sing the action rhyme — hop, skip, jump.</li></ul>',
  [['When you meet someone in the morning', 'Good morning'], ['When you go to bed', 'Good night'], ['When you meet someone after lunch', 'Good afternoon'], ['When someone helps you', 'Thank you']],
  [['greet', 'say hello'], ['morning', 'early part of the day'], ['evening', 'end of the day before night'], ['polite', 'kind in words']],
  [['What do you say at bedtime?', 'Good night'], ['What do you say when you make a mistake?', 'Sorry']],
  [['At 8 o’clock in the morning you say', ['Good morning', 'Good night', 'Good evening', 'Good afternoon'], 0, '']],
  { sort: { title: 'Which greeting?', groups: ['Good morning', 'Good afternoon', 'Good night'], items: [['Going to school', 0], ['After lunch', 1], ['Going to sleep', 2], ['Waking up', 0], ['Bedtime story', 2]] } });
E1(3, U2, 'Picture time', 'Picture Time', 'Children look at a picture of animals, birds and snakes, name them in English, count them, and sing a number rhyme about catching a fish and letting it go.',
  '<ul><li>Name the animals and birds in the picture; count the snakes; say what the monkey is doing.</li><li>Number rhyme: count one to ten — a fish is caught and let go again because it bit a finger.</li></ul>',
  '<ul><li>Circle the word <b>little</b>. Find rhyming words: five–alive, ten–again.</li><li>Count things in your classroom aloud.</li></ul>',
  [['Words that rhyme with five', 'alive'], ['Counting rhyme numbers', 'one to ten'], ['We let the fish go', 'because it bit a finger']],
  [['count', 'say numbers in order'], ['alive', 'living'], ['rhyme', 'words with the same ending sound'], ['animal', 'living thing like a cow or monkey']],
  [['Which word rhymes with ten?', 'again (or then, hen, pen)'], ['Name two birds you see around you.', 'crow, sparrow, parrot, pigeon']],
  [['Which word rhymes with five?', ['alive', 'four', 'fish', 'nine'], 0, '']]);
E1(4, U2, 'Cap-seller and monkeys', 'The Cap-seller and the Monkeys', 'A cap-seller sleeps under a tree; monkeys take all his caps and copy him; when he throws his own cap down in anger, the monkeys copy him again and throw their caps down — he collects them and goes home.',
  '<ul><li>The cap-seller sleeps under a tree. Monkeys take the caps and wear them.</li><li>He shakes his fist — they shake theirs. He throws his cap down — they all throw theirs down!</li><li>He picks up the caps and goes away happily.</li></ul>',
  '<ul><li>Act out the story: one cap-seller and many monkeys.</li><li>Monkeys copy what they see — that is how the cap-seller got the caps back.</li></ul>',
  [['Where did the cap-seller sleep?', 'under a tree'], ['Who took the caps?', 'the monkeys'], ['How did he get the caps back?', 'he threw his cap and the monkeys copied him'], ['Monkeys like to', 'copy']],
  [['cap', 'soft hat'], ['basket', 'container for carrying things'], ['copy', 'do the same as someone'], ['empty', 'with nothing inside']],
  [['Why did the monkeys throw their caps?', 'they copied the cap-seller'], ['What did the cap-seller carry on his head?', 'a basket of caps']],
  [['The monkeys sat on a', ['tree', 'house', 'car', 'boat'], 0, '']],
  { steps: { title: 'Put the story in order', list: ['The cap-seller sleeps under a tree', 'Monkeys take the caps', 'He wakes up and sees an empty basket', 'He throws down his own cap', 'The monkeys throw down the caps', 'He collects the caps and goes home'] } });
E1(5, U2, 'A farm', 'A Farm', 'A farm song about grandpa’s farm with animals and their sounds — a cow says moo — and a lesson about animals, birds and insects around us.',
  '<ul><li>Grandpa’s farm has a cow, and we add more animals with their sounds.</li><li>Around a house: cow, rat, sparrow, crow, pigeon, snake, peacock.</li></ul>',
  '<ul><li>Sing and add animal sounds from your own language — cat: miaow.</li><li>Talk about animals that live near your home.</li></ul>',
  [['A cow says', 'moo'], ['A cat says', 'miaow'], ['A dog says', 'woof (bow-wow)'], ['A bird with a beautiful tail', 'peacock']],
  [['farm', 'land where crops and animals are raised'], ['verandah', 'open space in front of a house'], ['beak', 'hard mouth of a bird'], ['field', 'open land for crops']],
  [['What animal was on grandpa’s farm?', 'a cow'], ['Name two birds near your home.', 'crow, sparrow, pigeon']],
  [['A duck says', ['quack', 'moo', 'baa', 'neigh'], 0, '']],
  { match: { pairs: [['cow', 'moo'], ['cat', 'miaow'], ['dog', 'woof'], ['duck', 'quack'], ['sheep', 'baa'], ['crow', 'caw']] } });
E1(6, U3, 'Fun with pictures', 'Fun with Pictures', 'Children name fruits and vegetables in a picture, count them, find the red fruits and green vegetables, and talk about why we eat fruits and vegetables.',
  '<ul><li>Fruits: apple, banana, mango, grapes, orange. Vegetables: carrot, tomato, potato, spinach, peas.</li><li>Red fruits: apple, strawberry. Green vegetables: spinach, peas, beans.</li></ul>',
  '<ul><li>Fruits and vegetables keep us healthy and strong.</li><li>Draw your favourite fruit and say its name.</li></ul>',
  [['A red fruit', 'apple'], ['A yellow fruit', 'banana'], ['A green leafy vegetable', 'spinach'], ['We eat fruits to stay', 'healthy']],
  [['fruit', 'sweet part of a plant we eat'], ['vegetable', 'plant part cooked or eaten raw'], ['healthy', 'well and strong'], ['colour', 'red, green, yellow…']],
  [['Name a green vegetable.', 'spinach, peas, beans'], ['Why do we eat fruits?', 'to stay healthy']],
  [['Which is a vegetable?', ['carrot', 'mango', 'apple', 'banana'], 0, '']],
  { sort: { title: 'Fruit or vegetable?', groups: ['Fruit', 'Vegetable'], items: [['Apple', 0], ['Carrot', 1], ['Mango', 0], ['Potato', 1], ['Banana', 0], ['Spinach', 1], ['Grapes', 0]] } });
E1(7, U3, 'The food we eat', 'The Food We Eat', 'Children open their lunch boxes — godok, poori with aloo sabzi, roti, idli with chutney, gobhi paratha, chilla — and a friend whose mother is sick gets food shared with her; we learn to share and thank.',
  '<ul><li>Each child brings food from home — food from many parts of India.</li><li>One child has no lunch because her mother is sick; friends share their paratha and chilla. She says “Thank you!”</li></ul>',
  '<ul><li>Share your food and say thank you.</li><li>Do not waste food; respect the people who grow and cook it.</li><li>Sight words: from, for, them, they, has, she, have.</li></ul>',
  [['Idli is eaten with', 'chutney'], ['Poori is eaten with', 'aloo sabzi'], ['Why had one child no lunch?', 'her mother was sick'], ['What did friends do?', 'shared their food']],
  [['share', 'give part of what you have'], ['lunch', 'meal in the middle of the day'], ['sick', 'not well'], ['thank', 'say you are grateful']],
  [['What should we do if a friend has no lunch?', 'share our food'], ['Name two foods from the lunch boxes.', 'idli, poori, roti, paratha, chilla']],
  [['When someone shares food with you, say', ['Thank you', 'Good night', 'Sorry', 'Go away'], 0, '']]);
E1(8, U4, 'The four seasons', 'The Four Seasons', 'A poem about the seasons — summer is hot, monsoon clouds bring rain, winter is cold and spring brings flowers — and what we wear and do in each.',
  '<ul><li><b>Summer</b>: hot; we like a dip in the pool. <b>Monsoon</b>: clouds bring rain and cool us. <b>Winter</b>: cold; we enjoy the sun. <b>Spring</b>: flowers bloom; children play.</li></ul>',
  '<ul><li>Summer — cotton clothes; winter — sweaters; monsoon — umbrella and raincoat.</li><li>Which season do you like? Why?</li></ul>',
  [['Hot season', 'summer'], ['Cold season', 'winter'], ['Rainy season', 'monsoon'], ['Season when flowers bloom', 'spring'], ['We carry an umbrella in', 'monsoon']],
  [['season', 'part of the year with its own weather'], ['bloom', 'open into flowers'], ['sweater', 'warm woollen clothing'], ['cool', 'a little cold']],
  [['What do you wear in winter?', 'a sweater'], ['What happens in spring?', 'flowers bloom; children play']],
  [['We wear woollen clothes in', ['winter', 'summer', 'monsoon', 'spring'], 0, '']],
  { sort: { title: 'Which season?', groups: ['Summer', 'Monsoon', 'Winter'], items: [['Ice cream and fan', 0], ['Umbrella', 1], ['Sweater', 2], ['Raincoat', 1], ['Dip in the pool', 0], ['Warm sun on the terrace', 2]] } });
E1(9, U4, 'Anandi’s rainbow', 'Anandi’s Rainbow', 'After rain, Anandi sees a big bright rainbow and wants to paint her garden flowers in its colours; she runs out with her cat Milli and finds the flowers already full of the rainbow’s colours.',
  '<ul><li>It rains; Anandi dreams of rainbows and wakes to see one across the sky.</li><li>She goes to the garden with her cat <b>Milli</b> to paint the flowers with rainbow colours — and finds nature has already coloured them.</li></ul>',
  '<ul><li>Rainbow colours: violet, indigo, blue, green, yellow, orange, red (VIBGYOR).</li><li>Draw a rainbow and name its colours.</li></ul>',
  [['Anandi’s cat', 'Milli'], ['Rainbow appears after', 'rain, when the sun shines'], ['Number of rainbow colours', '7'], ['Rainbow colours short form', 'VIBGYOR']],
  [['rainbow', 'arc of colours in the sky'], ['paint', 'colour with a brush'], ['garden', 'place where flowers grow'], ['bright', 'shining']],
  [['What did Anandi want to do?', 'paint the flowers with rainbow colours'], ['Who went with Anandi?', 'her cat Milli']],
  [['How many colours are in a rainbow?', ['seven', 'five', 'three', 'ten'], 0, '']]);
