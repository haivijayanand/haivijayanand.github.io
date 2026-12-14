/*
TOOL:    class2_english
FAMILY:  CBSE_REVISION / Class 2 English (Mridang)
VERSION: 1.0.0
DATE:    2026-12-08
CHAT:    Fill topic gaps in Class I-XII study explorers from NCERT books
CHANGES: 1.0.0 - all 13 chapters of Mridang (5 units), written from the NCERT 2026-27 text
*/
const E2 = (no, part, short, title, one, what, doo, facts, words, qa, quiz, extra) => G9.hum(Object.assign({ no, part, short, title, one, sec: [['What happens', what], ['Say it, do it', doo]], facts, terms: words, qa, quiz }, extra || {}));
const V1 = 'Unit 1 · Fun with Friends', V2 = 'Unit 2 · Welcome to My World', V3 = 'Unit 3 · Going Places', V4 = 'Unit 4 · Life Around Us', V5 = 'Unit 5 · Harmony';
E2(1, V1, 'My bicycle', 'My Bicycle', 'A poem about a child’s red bicycle — blue seat, black tyres and pedals, a bell that goes trin-trin — ridden fast or slow, kept clean, with a helmet for safety.',
  '<ul><li>The bicycle is red; seat blue; tyres and pedals black; the bell makes friends move aside.</li><li>Ride sometimes fast, sometimes slow; wear a helmet; keep the bicycle clean.</li></ul>',
  '<ul><li>Name the parts of a bicycle: seat, handle, bell, pedal, tyre, chain.</li><li>Safety: helmet, ride on the left, look both ways.</li></ul>',
  [['Colour of the bicycle', 'red'], ['Colour of the seat', 'blue'], ['Sound of the bell', 'trin… trin…'], ['Wear for safety', 'helmet']],
  [['pedal', 'part you push with your feet'], ['aside', 'to one side'], ['helmet', 'hard cap that protects the head'], ['track', 'path or way']],
  [['Why does the bell ring?', 'so friends move aside'], ['How do you keep a bicycle safe?', 'keep it clean; wear a helmet']],
  [['The tyres are', ['black', 'red', 'blue', 'green'], 0, '']]);
E2(2, V1, 'Picture reading', 'Picture Reading', 'Children look at a picture of friends playing games, talk about it, and read a story of children (like Babli) playing together in a courtyard — skipping, throwing and picking up things.',
  '<ul><li>Count the children and say what games they play.</li><li>Friends gather in the courtyard, skip, throw a ball, pick up stones and have fun playing together.</li></ul>',
  '<ul><li>Talk about your favourite game and who you play with.</li><li>Action words: skipped, threw, gathered, brought, picked.</li></ul>',
  [['Where did the friends play?', 'in the courtyard'], ['Action word for jumping over a rope', 'skipped'], ['Past form of throw', 'threw'], ['Past form of bring', 'brought']],
  [['courtyard', 'open space inside or near a house'], ['gathered', 'came together'], ['skipped', 'jumped over a rope'], ['picked', 'took up']],
  [['What games do you play?', 'hide and seek, skipping, ball games'], ['Who do you play with?', 'my friends']],
  [['Past form of pick is', ['picked', 'pick', 'picking', 'pickt'], 0, '']],
  { match: { pairs: [['throw', 'threw'], ['bring', 'brought'], ['skip', 'skipped'], ['gather', 'gathered'], ['pick', 'picked']] } });
E2(3, V2, 'It is fun', 'It is Fun', 'A poem about pretending to be animals — leap like a lamb, climb like a cat, hop like a frog, swim like a fish, trot like a horse, fly like a bird.',
  '<ul><li>It is fun to act like animals: lamb leaps, cat climbs, frog hops, fish swims, horse trots, bird flies.</li></ul>',
  '<ul><li>Act out each animal movement.</li><li>Sight words: this, that, like, to, them, all, none.</li></ul>',
  [['A lamb', 'leaps'], ['A frog', 'hops'], ['A horse', 'trots'], ['A fish', 'swims'], ['A bird', 'flies']],
  [['leap', 'jump high'], ['trot', 'run with short steps (horse)'], ['climb', 'go up'], ['swim', 'move in water']],
  [['How does a cat move in the poem?', 'it climbs'], ['Which animal trots?', 'a horse']],
  [['A frog likes to', ['hop', 'fly', 'trot', 'climb'], 0, '']],
  { match: { pairs: [['lamb', 'leap'], ['cat', 'climb'], ['frog', 'hop'], ['fish', 'swim'], ['horse', 'trot'], ['bird', 'fly']] } });
E2(4, V2, 'Seeing without seeing', 'Seeing without Seeing', 'Onshangla comes home quiet because a new boy in class cannot see; her mother Ava blindfolds her with a scarf and helps her “see” things by touch, smell and sound, so she understands how her new friend knows the world.',
  '<ul><li>A new boy who cannot see joins Onshangla’s class.</li><li>Her mother (Ava) ties a scarf over her eyes and asks her to tell what is in front of her by touching, sniffing and listening.</li><li>Onshangla learns we can know things without seeing — and decides to help her friend.</li></ul>',
  '<ul><li>Play a blindfold game: guess objects by touch and smell.</li><li>Be kind and helpful to children with special needs.</li></ul>',
  [['Onshangla calls her mother', 'Ava'], ['Who was new in class?', 'a boy who could not see'], ['What covered Onshangla’s eyes?', 'a scarf'], ['Senses used', 'touch, smell, hearing']],
  [['quiet', 'making no noise'], ['sniff', 'smell with short breaths'], ['blink', 'close and open eyes quickly'], ['difficulties', 'problems']],
  [['Why was Onshangla quiet?', 'she was thinking about the new boy who could not see'], ['What did she learn?', 'we can know things by touch, smell and sound']],
  [['Onshangla guessed things by', ['touching and smelling', 'seeing', 'reading', 'writing'], 0, '']]);
E2(5, V3, 'Come back soon', 'Come Back Soon', 'A poem about ways to travel — bus, train, boat, plane, taxi, car, even a rocket — near or far, always coming back home soon.',
  '<ul><li>We can travel by bus, train, boat, plane, taxi, car — near or far.</li><li>Wherever we go, we come back home soon.</li></ul>',
  '<ul><li>Which vehicle goes on water? in the air? on rails?</li><li>Draw a vehicle — real or imaginary.</li></ul>',
  [['Goes on water', 'boat'], ['Flies in the air', 'plane'], ['Runs on rails', 'train'], ['Goes to space', 'rocket']],
  [['travel', 'go from one place to another'], ['near', 'close by'], ['far', 'a long way off'], ['rocket', 'vehicle that goes into space']],
  [['Have you travelled by train?', 'answers vary'], ['Which vehicle goes on water?', 'a boat']],
  [['Which travels on rails?', ['train', 'boat', 'plane', 'taxi'], 0, '']],
  { sort: { title: 'Where does it go?', groups: ['Land', 'Water', 'Air'], items: [['Bus', 0], ['Boat', 1], ['Plane', 2], ['Train', 0], ['Ship', 1], ['Helicopter', 2], ['Taxi', 0]] } });
E2(6, V3, 'Between home and school', 'Between Home and School', 'Ravi of Class 2 walks to school with his friend through paddy fields and a mango grove, jumping over canals, climbing trees and watching garden lizards, yet reaches on time.',
  '<ul><li>Ravi and his friend go to school on foot by the shortest route — paddy fields, mango grove, main road.</li><li>On the way: jumping over canals, climbing trees, swinging on branches, watching lizards — and still on time.</li></ul>',
  '<ul><li>Describe your way to school.</li><li>Phonics: words with ch — chair, cheese, branch.</li></ul>',
  [['Ravi studies in', 'Class 2'], ['How Ravi goes to school', 'on foot'], ['Trees in the grove', 'mango'], ['Fields on the way', 'paddy (rice) fields']],
  [['paddy', 'rice plant / rice field'], ['grove', 'small group of trees'], ['route', 'way from one place to another'], ['canal', 'man-made water channel']],
  [['What does Ravi pass on the way?', 'paddy fields, a mango grove, the main road'], ['What fun do they have?', 'jumping over canals, climbing trees, watching lizards']],
  [['Ravi goes to school', ['on foot', 'by bus', 'by car', 'by boat'], 0, '']]);
E2(7, V3, 'This is my town', 'This is My Town', 'A chain poem: my town has streets, my street has houses, my house has rooms, my room has a bed, on it a basket of flowers — then back again from flowers to town.',
  '<ul><li>Town → street → house → room → bed → basket → flowers, and then back: flowers in a basket … street in the town.</li></ul>',
  '<ul><li>Use in, on, there is, there are.</li><li>Make your own chain: school → class → desk → bag → book.</li></ul>',
  [['In the basket there are', 'flowers'], ['In my street there are', 'houses'], ['On the bed there is', 'a basket'], ['Biggest place in the poem', 'town']],
  [['town', 'place bigger than a village'], ['street', 'road with houses'], ['basket', 'container for things'], ['room', 'part of a house']],
  [['What is on the bed?', 'a basket'], ['What is in the basket?', 'flowers']],
  [['In my house there are', ['rooms', 'streets', 'towns', 'trains'], 0, '']],
  { steps: { title: 'Big to small', list: ['Town', 'Street', 'House', 'Room', 'Bed', 'Basket', 'Flowers'] } });
E2(8, V4, 'A show of clouds', 'A Show of Clouds', 'Lying on their back, a child watches clouds and sees shapes — a big white bear, a ship on a white sea, an elephant waving its trunk — a fun show in the sky.',
  '<ul><li>The child lies down and looks up at the sky.</li><li>Clouds look like a bear, a ship sailing, an elephant waving its trunk.</li></ul>',
  '<ul><li>Look at clouds and say what shapes you see.</li><li>Colour words: white, grey, blue, black.</li></ul>',
  [['First cloud shape', 'a big white bear'], ['Second cloud shape', 'a ship sailing'], ['Third cloud shape', 'an elephant waving its trunk'], ['Rain clouds look', 'grey / dark']],
  [['lie', 'rest flat'], ['sailing', 'moving on water'], ['waving', 'moving to and fro'], ['trunk', 'long nose of an elephant']],
  [['What did the child see first?', 'a big white bear'], ['How did the elephant greet the child?', 'by waving its trunk']],
  [['The child was looking at the', ['sky', 'sea', 'garden', 'book'], 0, '']]);
E2(9, V4, 'My name', 'My Name', 'A little fly forgets its name and asks a tree, a cow, an ant, grass and the wind; nobody knows — until it remembers by itself (it is a fly!).',
  '<ul><li>The fly asks the tree, who sends it to the cow sleeping in its shade; the cow, the ant and others do not know either.</li><li>At last the fly remembers its name itself.</li></ul>',
  '<ul><li>Ask “Do you know my name?” politely.</li><li>Sight words: his, do you, it, my, one, when, about.</li></ul>',
  [['Who forgot its name?', 'a little fly'], ['Who slept in the tree’s shade?', 'the cow'], ['Did anyone know its name?', 'no — the fly remembered itself']],
  [['shade', 'cool dark area under a tree'], ['forgot', 'could not remember'], ['remembered', 'brought back to mind'], ['dear', 'kind word for someone loved']],
  [['Whom did the fly ask first?', 'the tree'], ['How did the story end?', 'the fly remembered its name']],
  [['The cow was', ['sleeping in the shade', 'eating grass', 'running', 'flying'], 0, '']]);
E2(10, V4, 'The crow', 'The Crow', 'A black crow wants to be beautiful, sticks peacock feathers on himself and dances proudly; the other birds laugh and he learns to love himself as he is.',
  '<ul><li>The crow finds peacock feathers and sticks them in his tail, wings and head, saying “I am beautiful”.</li><li>The feathers fall / birds laugh; he learns he is fine as a crow.</li></ul>',
  '<ul><li>Lesson: be yourself; everyone is special.</li><li>Identify birds: crow, peacock, parrot, sparrow.</li></ul>',
  [['Colour of the crow', 'black'], ['Feathers he used', 'peacock feathers'], ['Lesson', 'love yourself as you are']],
  [['feather', 'soft thing covering a bird'], ['colourful', 'having many colours'], ['wings', 'parts a bird flies with'], ['fool', 'silly person']],
  [['Why did the crow stick feathers on himself?', 'he wanted to look beautiful'], ['What should the crow learn?', 'to be happy as himself']],
  [['The crow stuck feathers of a', ['peacock', 'parrot', 'hen', 'duck'], 0, '']]);
E2(11, V4, 'The smart monkey', 'The Smart Monkey', 'Anju and Farida eat groundnuts on a park bench and throw the peels on the ground; a monkey above picks up the peels and drops them in the dustbin — teaching them to keep places clean.',
  '<ul><li>The girls shop, then rest under a tree and eat groundnuts, throwing the peels and an empty bottle around.</li><li>The monkey collects the litter and puts it in the dustbin; the girls feel ashamed and learn.</li></ul>',
  '<ul><li>Always use a dustbin; keep parks clean.</li><li>Sight words: then, down, on, with, in, them, under, nearby.</li></ul>',
  [['Girls in the story', 'Anju and Farida'], ['What did they eat?', 'groundnuts'], ['What did the monkey do?', 'put the peels in the dustbin'], ['Lesson', 'keep places clean']],
  [['peel', 'outer skin of fruit or nut'], ['dustbin', 'container for waste'], ['branch', 'arm of a tree'], ['empty', 'with nothing inside']],
  [['Why is the monkey smart?', 'it put the litter in the dustbin'], ['What should the girls have done?', 'thrown the peels in the dustbin']],
  [['The monkey put the peels in the', ['dustbin', 'river', 'bag', 'tree'], 0, '']]);
E2(12, V5, 'Little drops of water', 'Little Drops of Water', 'A poem: little drops of water and grains of sand make the mighty ocean and the land; little words of love and acts of kindness spread happiness.',
  '<ul><li>Small things add up — drops make oceans, grains make land.</li><li>Small kind words and deeds make the world happy.</li></ul>',
  '<ul><li>Save water — close taps, reuse water.</li><li>Do one small kind act every day.</li></ul>',
  [['Drops of water make', 'the mighty ocean'], ['Grains of sand make', 'the pleasant land'], ['Little acts of kindness spread', 'smiles and happiness']],
  [['mighty', 'very big and strong'], ['pleasant', 'nice'], ['kindness', 'being kind'], ['grain', 'tiny piece']],
  [['What do little drops of water make?', 'the mighty ocean'], ['Name a little act of kindness.', 'helping a friend, sharing']],
  [['Little grains of sand make the', ['land', 'ocean', 'sky', 'river'], 0, '']]);
E2(13, V5, 'We are all Indians', 'We are all Indians', 'Children from different states introduce themselves — Ramu from Gujarat (Garba), Meenakshi from Tamil Nadu (Pongal), Gulabo from Rajasthan (puppets), Unni from Kerala — different languages and festivals, but all Indians.',
  '<ul><li>Ramu — Gujarat, Gujarati, Garba dance. Meenakshi — Tamil Nadu, Tamil, Pongal. Gulabo — Rajasthan, colourful clothes and puppets. Unni — Kerala, Malayalam.</li><li>We speak many languages and celebrate many festivals; we are all Indians.</li></ul>',
  '<ul><li>Introduce yourself: name, state, language, festival.</li><li>Learn a greeting in another Indian language.</li></ul>',
  [['Ramu’s dance', 'Garba (Gujarat)'], ['Meenakshi’s festival', 'Pongal (Tamil Nadu)'], ['Unni speaks', 'Malayalam (Kerala)'], ['Gulabo comes from', 'Rajasthan']],
  [['festival', 'day of celebration'], ['puppet', 'doll moved by strings or hands'], ['neighbour', 'person living nearby'], ['travel', 'go to places']],
  [['What language does Meenakshi speak?', 'Tamil'], ['What makes us all Indians?', 'we belong to one country though our languages and festivals differ']],
  [['Garba is a dance of', ['Gujarat', 'Kerala', 'Tamil Nadu', 'Punjab'], 0, '']],
  { match: { pairs: [['Ramu', 'Gujarat'], ['Meenakshi', 'Tamil Nadu'], ['Gulabo', 'Rajasthan'], ['Unni', 'Kerala']] } });
