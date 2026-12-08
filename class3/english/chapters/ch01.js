/*
TOOL:    class3_english
FAMILY:  CBSE_REVISION / Class 3 English (Santoor)
VERSION: 1.0.0
DATE:    2026-12-08
CHAT:    Fill topic gaps in Class I-XII study explorers from NCERT books
CHANGES: 1.0.0 - all 12 chapters of Santoor (4 units), written from the NCERT 2026-27 text
*/
const E3 = (no, part, short, title, one, what, doo, facts, words, qa, quiz, extra) => G9.hum(Object.assign({ no, part, short, title, one, sec: [['What happens', what], ['Think and do', doo]], facts, terms: words, qa, quiz }, extra || {}));
const W1 = 'Unit 1 · Fun with Friends', W2 = 'Unit 2 · Toys and Games', W3 = 'Unit 3 · Good Food', W4 = 'Unit 4 · The Sky';
E3(1, W1, 'Colours', 'Colours', 'A short poem about two children who each have a few crayons; by sharing, they have a full pack — plus a picture story where a duck helps a hen and her chicks cross a stream.',
  '<ul><li>One child has red, yellow and blue crayons; the other has green, purple and black.</li><li>“If we share our crayons, we have a full pack!”</li><li>Picture story: the hen cannot swim, so the duck carries the chicks across the stream.</li></ul>',
  '<ul><li>Share your things with friends.</li><li>Young ones: duck–duckling, hen–chick, cow–calf, dog–puppy, cat–kitten.</li></ul>',
  [['Number of children in the poem', 'two'], ['Why share crayons?', 'to have a full pack'], ['Who could not swim?', 'the hen'], ['Young one of a cow', 'calf']],
  [['crayon', 'coloured wax stick for drawing'], ['share', 'use together'], ['stream', 'small river'], ['duckling', 'young duck']],
  [['How do the children get a full pack?', 'by sharing their crayons'], ['How did the hen cross the stream?', 'the duck helped carry the chicks']],
  [['Young one of a dog', ['puppy', 'kitten', 'calf', 'chick'], 0, '']],
  { match: { pairs: [['duck', 'duckling'], ['hen', 'chick'], ['cow', 'calf'], ['dog', 'puppy'], ['cat', 'kitten']] } });
E3(2, W1, 'Badal and Moti', 'Badal and Moti', 'Badal finds a shivering puppy on a cold evening and brings it home; his mother lets him keep it if he takes care of it; Badal names him Moti and they become best friends.',
  '<ul><li>Badal lives with his mother in a village. Returning from school, he finds a puppy shivering in the cold.</li><li>Mother agrees if Badal promises to look after it; he names it <b>Moti</b>, feeds and plays with it.</li></ul>',
  '<ul><li>How should we care for pets? Food, water, shelter, love, a vet.</li><li>Be kind to animals.</li></ul>',
  [['Boy in the story', 'Badal'], ['Name of the puppy', 'Moti'], ['Why did Badal bring the puppy home?', 'it was shivering in the cold'], ['Mother’s condition', 'take care of the puppy']],
  [['shivering', 'shaking with cold'], ['puppy', 'young dog'], ['promise', 'say you will surely do something'], ['care', 'looking after']],
  [['What did Badal promise his mother?', 'to take care of the puppy'], ['How can we care for a pet?', 'food, water, a warm place, love']],
  [['Badal found the puppy', ['shivering in the cold', 'in a shop', 'at school', 'in a river'], 0, '']]);
E3(3, W1, 'Best friends', 'Best Friends', 'Four shape friends — Circle, Square, Triangle and Rectangle — quarrel about who is best; then they find they can make a beautiful house only by joining together.',
  '<ul><li>Each shape says it is the best — Circle is round, Square has equal sides, Triangle is pointed, Rectangle is long.</li><li>Together they make a house: square walls, triangle roof, rectangle door, circle window.</li></ul>',
  '<ul><li>Find shapes in your classroom.</li><li>Lesson: we are better together.</li></ul>',
  [['The four friends', 'Circle, Square, Triangle, Rectangle'], ['Shape with no corners', 'circle'], ['Shape with three sides', 'triangle'], ['Lesson', 'together we are best']],
  [['shape', 'outline form of a thing'], ['edge', 'side line of a shape'], ['corner', 'point where two sides meet'], ['quarrel', 'angry argument']],
  [['Why did the shapes fight?', 'each said it was the best'], ['What did they make together?', 'a house (picture)']],
  [['A shape with four equal sides', ['square', 'circle', 'triangle', 'oval'], 0, '']]);
E3(4, W2, 'Out in the garden', 'Out in the Garden', 'A picture of children playing outdoors and a poem about a ball — it bounces, rolls, slides and sways as children throw and catch it in the garden.',
  '<ul><li>Children play many games in the open space before their houses.</li><li>A ball can bounce, roll, be thrown and caught.</li></ul>',
  '<ul><li>Action words: bounce, throw, slide, sway, catch.</li><li>Play outside every day.</li></ul>',
  [['A ball can', 'bounce'], ['A swing can', 'sway'], ['Playground slide is for', 'sliding down']],
  [['bounce', 'spring back up'], ['throw', 'send through the air'], ['slide', 'move smoothly down'], ['sway', 'move from side to side']],
  [['Where do you play?', 'in the park, garden or ground'], ['Name two outdoor games.', 'kho-kho, cricket, hide and seek']],
  [['A swing moves', ['to and fro', 'up a wall', 'under water', 'nowhere'], 0, '']]);
E3(5, W2, 'Talking toys', 'Talking Toys', 'In a toy shop the toys wait eagerly to be bought; a girl chooses Snakes and Ladders, and later a woman buys toys for her son — the toys talk and hope to be chosen.',
  '<ul><li>Holiday market; the toy shop opens at 9 a.m. with wooden toys, soft toys, board games, bats and balls.</li><li>A girl chooses Snakes and Ladders; a talking doll and a toy elephant hope a woman and her son will pick them.</li><li>Indian toys: Channapatna toys, Kondapalli dolls, toy Vande Bharat train.</li></ul>',
  '<ul><li>What is your favourite toy? Why?</li><li>Look after your toys; share them.</li></ul>',
  [['Shop opened at', '9 a.m.'], ['Game chosen by the girl', 'Snakes and Ladders'], ['Wooden toys from Karnataka', 'Channapatna'], ['Dolls from Andhra Pradesh', 'Kondapalli']],
  [['displayed', 'shown for people to see'], ['eagerly', 'with great wish'], ['excitement', 'feeling of joy and eagerness'], ['board game', 'game played on a board']],
  [['How did the toys feel?', 'excited and eager to be bought'], ['Name an Indian toy.', 'Channapatna toys, Kondapalli dolls']],
  [['Channapatna toys are made of', ['wood', 'plastic', 'glass', 'paper'], 0, '']]);
E3(6, W2, 'Paper boats', 'Paper Boats', 'Meena floats paper boats in a stream; a naughty boy overturns them for fun; when she stops him, he admits he cannot make boats, so Meena teaches him and they play together.',
  '<ul><li>Meena puts paper boats in the stream near the bamboo bridge.</li><li>A boy pushes them over “because it is fun”. Meena asks him to stop.</li><li>He wants to play too but cannot fold boats; Meena shows him how, with coloured paper. They become friends.</li></ul>',
  '<ul><li>Make a paper boat by folding paper.</li><li>Lesson: turn a quarrel into friendship by sharing.</li></ul>',
  [['Girl in the story', 'Meena'], ['Where she floated boats', 'a stream near the bamboo bridge'], ['Why the boy overturned the boats', 'he thought it was fun'], ['How it ended', 'Meena taught him; they played together']],
  [['delighted', 'very happy'], ['several', 'more than a few'], ['overturning', 'turning upside down'], ['stream', 'small flowing water']],
  [['Why did the boy stop?', 'Meena asked him and offered to help'], ['What did Meena teach him?', 'how to fold paper boats']],
  [['Meena’s boats were made of', ['paper', 'wood', 'leaves', 'plastic'], 0, '']]);
E3(7, W3, 'The big laddoo', 'The Big Laddoo', 'A funny poem: if all laddoos were one laddoo, all children one child, all seas one sea — and the big child threw the big laddoo into the big sea — what a big splish-splash!',
  '<ul><li>Imagine everything joined into one BIG thing.</li><li>The big child throws the big laddoo into the big sea — SPLISH-SPLASH!</li><li>Picture story: from wheat field to chapati on the plate.</li></ul>',
  '<ul><li>Name round things: laddoo, ball, coin, moon.</li><li>Kinds of laddoo: besan, motichoor, coconut, til.</li></ul>',
  [['Sound of the big laddoo falling', 'splish-splash'], ['Laddoo shape', 'round'], ['Chapati is made from', 'wheat flour']],
  [['laddoo', 'round Indian sweet'], ['sea', 'large body of salt water'], ['splash', 'sound of something hitting water'], ['imagine', 'picture in the mind']],
  [['What would happen if the big child threw the big laddoo?', 'a big splish-splash in the sea'], ['Name a round thing.', 'ball, coin, laddoo']],
  [['The poem is funny because it', ['imagines everything as one big thing', 'is about a sad laddoo', 'teaches maths', 'has no rhyme'], 0, '']]);
E3(8, W3, 'Thank God!', 'Thank God!', 'A farmer grows fine grapes and watermelons and decides to gift the best fruit to the king; he takes grapes because watermelons are too heavy; the annoyed king has the grapes thrown at him, and the farmer laughs, “Thank God I did not bring watermelons!”',
  '<ul><li>The farmer works hard on his fruit farm; his wife says the best fruits are watermelons and grapes.</li><li>He carries grapes to the palace (watermelons too heavy) and quietly places them before the king.</li><li>The king, disturbed, orders the grapes thrown at him — the farmer laughs: thank God they were not watermelons!</li></ul>',
  '<ul><li>Find the funny twist in the story.</li><li>Sight words: grow, kept, front, again.</li></ul>',
  [['Fruits the farmer grew specially', 'grapes and watermelons'], ['Gift he took', 'grapes'], ['Why not watermelons?', 'too heavy for the long journey'], ['Why did he thank God?', 'being hit by grapes was better than watermelons']],
  [['journey', 'travel from one place to another'], ['guard', 'person who protects a place'], ['royal', 'of a king or queen'], ['wise', 'clever and thoughtful']],
  [['Why did the farmer take grapes?', 'the palace was far and watermelons were heavy'], ['What made the farmer laugh?', 'he was glad he had not brought watermelons']],
  [['The farmer wanted to gift fruit to the', ['king', 'guard', 'teacher', 'neighbour'], 0, '']]);
E3(9, W3, 'Madhu’s wish', 'Madhu’s Wish', 'Kind Madhu shares lunch with an old man under a banyan tree and gets a wish; greedy for snacks, he asks the tree for only food and “nothing else” — then gets hiccups and thirst but cannot get water, and learns to think before wishing.',
  '<ul><li>Madhu loves food; he shares lunch with an old man, who grants him a wish from the tree.</li><li>He wishes only for food — laddoos, fruits, savouries appear.</li><li>He gets hiccups and is thirsty but water does not come, since he asked for nothing else. He learns his lesson.</li></ul>',
  '<ul><li>Think before you wish; too much of one thing is not good.</li><li>Eat a balanced meal and drink water.</li></ul>',
  [['Where Madhu ate lunch', 'under a banyan tree'], ['Who he shared lunch with', 'an old man'], ['His wish', 'only different types of food'], ['Problem he faced', 'hiccups and thirst, but no water']],
  [['wish', 'something you want to happen'], ['savouries', 'salty snacks'], ['hiccups', 'sudden jerky sounds from the throat'], ['instead', 'in place of']],
  [['Why did the old man give Madhu a wish?', 'Madhu was kind and shared his food'], ['What was wrong with Madhu’s wish?', 'he asked for nothing else, not even water']],
  [['Madhu got a wish because he', ['shared his food', 'won a race', 'cleaned the tree', 'found gold'], 0, '']]);
E3(10, W4, 'Night', 'Night', 'A poem wondering where the sun goes at night and how the moon and distant stars peep out in the dark sky — plus a picture of a street with two dustbins (blue for dry, green for wet waste).',
  '<ul><li>After sunset the sky gets dark; the moon and stars peep out; we wonder about them.</li><li>Picture talk: blue dustbin for dry waste, green for wet waste; a man with a white stick cannot see.</li></ul>',
  '<ul><li>Segregate waste: wet (green), dry (blue).</li><li>Watch the night sky with an adult.</li></ul>',
  [['Green dustbin for', 'wet waste'], ['Blue dustbin for', 'dry waste'], ['White stick is used by', 'a person who cannot see'], ['What shines at night', 'moon and stars']],
  [['wonder', 'feel curious'], ['distant', 'far away'], ['peep', 'look quickly'], ['night', 'dark time after sunset']],
  [['Where does the sun go at night?', 'it shines on the other side of the earth'], ['Why are there two dustbins?', 'to separate wet and dry waste']],
  [['Vegetable peels go in the', ['green dustbin', 'blue dustbin', 'river', 'road'], 0, '']]);
E3(11, W4, 'Chanda Mama counts stars', 'Chanda Mama Counts the Stars', 'Chanda Mama (the Moon) starts counting the stars but falls asleep before morning; each evening he forgets where he stopped and starts again — the stars are too many to count.',
  '<ul><li>The Moon counts 1 … 100 … 999 and falls asleep; the Sun peeps out.</li><li>Next evening he has forgotten the count and starts again; tears in his eyes — he can never finish.</li></ul>',
  '<ul><li>Does the Moon look the same every night? (No — its shape changes: phases.)</li><li>Count stars you see in a small patch of sky.</li></ul>',
  [['Chanda Mama is', 'the Moon'], ['What he tried to count', 'the stars'], ['Why he never finished', 'he fell asleep and forgot the count'], ['Moon’s changing shapes', 'phases']],
  [['count', 'find how many'], ['round', 'shaped like a circle'], ['tears', 'drops from the eyes when sad'], ['peeped', 'looked out a little']],
  [['Why could Chanda Mama not finish?', 'he fell asleep and forgot where he stopped'], ['Does the moon always look round?', 'no — its shape changes']],
  [['Who peeped out in the morning?', ['the Sun', 'the Moon', 'a star', 'a cloud'], 0, '']]);
E3(12, W4, 'Chandrayaan', 'Chandrayaan', 'Curious Rani asks how far the Moon is; her family and teacher tell her about India’s Chandrayaan missions — Chandrayaan-3 landed near the Moon’s south pole in 2023 — and Rani dreams of becoming a space scientist.',
  '<ul><li>Rani hears “Chanda mama door ke” and asks how far the Moon is.</li><li>She learns about rockets, ISRO scientists and Chandrayaan — India’s Moon mission.</li><li>Chandrayaan-3 landed on the Moon (23 August 2023), near the south pole.</li></ul>',
  '<ul><li>Ask questions — curiosity leads to science.</li><li>Draw a rocket going to the Moon.</li></ul>',
  [['Curious girl', 'Rani'], ['India’s Moon mission', 'Chandrayaan'], ['Space agency of India', 'ISRO'], ['Chandrayaan-3 landed', '23 August 2023'], ['Rani wants to be', 'a scientist']],
  [['curious', 'wanting to know'], ['rocket', 'vehicle that goes to space'], ['scientist', 'person who studies and discovers'], ['mission', 'important task or journey']],
  [['What did Rani want to know?', 'how far the Moon is'], ['What is Chandrayaan?', 'India’s mission to the Moon']],
  [['India’s space agency is', ['ISRO', 'NASA', 'IMD', 'RBI'], 0, '']]);
