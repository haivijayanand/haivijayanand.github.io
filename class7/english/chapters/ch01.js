/*
TOOL:    class7_english
FAMILY:  CBSE_REVISION / Class 7 English (Poorvi)
VERSION: 1.0.0
DATE:    2026-12-08
CHAT:    Fill topic gaps in Class I-XII study explorers from NCERT books
CHANGES: 1.0.0 - all 15 pieces of Poorvi (5 units), written from the NCERT 2026-27 text
*/
const E7 = (no, part, short, title, one, what, theme, facts, words, qa, quiz, extra) => G9.hum(Object.assign({ no, part, short, title, one, sec: [['In brief', what], ['Theme and craft', theme]], facts, terms: words, qa, quiz }, extra || {}));
const Q1 = 'Unit 1 · Learning Together', Q2 = 'Unit 2 · Wit and Humour', Q3 = 'Unit 3 · Dreams and Discoveries', Q4 = 'Unit 4 · Travel and Adventure', Q5 = 'Unit 5 · Bravehearts';
E7(1, Q1, 'The day the river spoke', 'The Day the River Spoke', 'Jahnavi, a bright girl in a coastal village, longs to go to school, but her family needs her at home; crying by the river, she hears the river “speak” to her, gains courage, and her wish to study comes true.',
  '<ul><li>Jahnavi lives with her parents and three brothers; the brothers go to school, she helps at home.</li><li>By the river, a kingfisher and a lizard nearby, a sleepy, murmuring voice asks what the matter is — the river.</li><li>Encouraged, Jahnavi speaks up for her dream, and the way opens for her to go to school.</li></ul>',
  '<ul><li>Theme: every girl’s right to education; nature as a friend.</li><li>Personification: the river speaks.</li></ul>',
  [['Main character', 'Jahnavi'], ['Where she lived', 'a coastal village'], ['Her wish', 'to go to school'], ['Who spoke to her', 'the river'], ['Literary device', 'personification']],
  [['murmuring', 'speaking in a low voice'], ['thicket', 'dense bushes'], ['startled', 'surprised'], ['slithered', 'moved sliding side to side']],
  [['Why was Jahnavi sad?', 'she could not go to school like her brothers'], ['How did the river help?', 'it listened and encouraged her to pursue her dream']],
  [['Jahnavi wanted to', ['go to school', 'become a fisher', 'leave the village', 'swim'], 0, '']]);
E7(2, Q1, 'Try again', 'Try Again', 'Eliza Cook’s poem about King Bruce of Scotland who, sad after many failures, watches a spider fail again and again to reach its web and finally succeed — and learns to try again.',
  '<ul><li>Bruce, lonely and losing heart, sees a spider try six times to swing to a beam.</li><li>On the seventh attempt it succeeds; Bruce is inspired to keep trying.</li></ul>',
  '<ul><li>Message: perseverance — never give up after failure.</li><li>Ballad form, rhyming quatrains.</li></ul>',
  [['Poet', 'Eliza Cook'], ['King in the poem', 'Robert Bruce of Scotland'], ['Who inspired him', 'a spider'], ['Message', 'try, try again']],
  [['monarch', 'king or queen'], ['perseverance', 'continuing despite difficulty'], ['flung', 'threw himself down'], ['succeed', 'achieve the goal']],
  [['Why was Bruce sad?', 'he had tried and failed to do a great deed'], ['What did the spider teach him?', 'to keep trying until success']],
  [['Bruce learned from a', ['spider', 'bird', 'soldier', 'teacher'], 0, '']]);
E7(3, Q1, 'Three days to see', 'Three Days to See', 'Helen Keller, blind and deaf from infancy, imagines having sight for three days — day one to see the people she loves, day two to see the history of the world in museums, day three to see the busy everyday world — and urges us to use our senses as if we would lose them tomorrow.',
  '<ul><li>Day 1: faces of friends and her teacher Anne Sullivan, a baby, her dogs, the woods.</li><li>Day 2: dawn, the museums of natural history and art, the theatre.</li><li>Day 3: the city at work, everyday life.</li><li>She notes many sighted people see little; use every sense fully.</li></ul>',
  '<ul><li>Theme: gratitude for our senses.</li><li>Essay with vivid imagery.</li></ul>',
  [['Author', 'Helen Keller'], ['Her teacher', 'Anne Sullivan'], ['Day 1 she would see', 'people she loves'], ['Day 2', 'museums — history and art'], ['Day 3', 'the everyday world of work']],
  [['imagine', 'picture in the mind'], ['senses', 'sight, hearing, touch, taste, smell'], ['grateful', 'thankful'], ['glimpse', 'brief look']],
  [['What would Helen see on the first day?', 'the faces of loved ones and nature'], ['What is her advice to us?', 'use our eyes and senses as if we would lose them tomorrow']],
  [['Helen Keller’s teacher was', ['Anne Sullivan', 'Marie Curie', 'Florence Nightingale', 'Mother Teresa'], 0, '']]);
E7(4, Q2, 'Dr Dolittle', 'Animals, Birds, and Dr. Dolittle', 'From Hugh Lofting’s story: Doctor Dolittle’s parrot Polynesia teaches him the language of animals, so he gives up treating people to become a doctor for animals — curing a horse that needed spectacles and becoming famous among animals.',
  '<ul><li>The doctor loves animals; his human patients leave.</li><li>Polynesia the parrot reveals animals have their own language and teaches him.</li><li>He cures a plough horse who just needed glasses; animals flock to him.</li></ul>',
  '<ul><li>Humour through talking animals and odd situations.</li><li>Theme: kindness to animals; understanding others.</li></ul>',
  [['Author', 'Hugh Lofting'], ['Parrot', 'Polynesia'], ['What the parrot taught', 'animal language'], ['The horse needed', 'spectacles']],
  [['veterinary', 'related to animal medicine'], ['patient', 'person or animal treated by a doctor'], ['plough', 'farm tool pulled by animals'], ['fame', 'being well known']],
  [['How did the doctor learn animal language?', 'from Polynesia the parrot'], ['Why did he become an animal doctor?', 'he could understand and help animals']],
  [['Polynesia was a', ['parrot', 'dog', 'horse', 'pig'], 0, '']]);
E7(5, Q2, 'A funny man', 'A Funny Man', 'Natalie Joan’s nonsense poem about a polite but funny man with a shoe on his head and hats on his feet, who offers a currant bun as a rose, sings a strange song, and goes away doing everything upside down.',
  '<ul><li>He raises his shoe instead of his hat; presents a bun as a rose.</li><li>He sings oddly, sits on the ground; the speaker staggers in surprise.</li></ul>',
  '<ul><li>Humour through reversal and nonsense.</li><li>Rhyme scheme abcb in quatrains.</li></ul>',
  [['Poet', 'Natalie Joan'], ['On his head', 'a shoe'], ['On his feet', 'hats'], ['He offered as a rose', 'a currant bun']],
  [['polite', 'well-mannered'], ['staggered', 'walked unsteadily'], ['currant bun', 'sweet bread with dried grapes'], ['nonsense poem', 'funny, illogical poem']],
  [['What makes the man funny?', 'he does everything the wrong way round'], ['How was he polite?', 'he raised his shoe and offered a “rose”']],
  [['The man wore hats on his', ['feet', 'head', 'hands', 'knees'], 0, '']]);
E7(6, Q2, 'Say the right thing', 'Say the Right Thing', 'A humorous play: Mrs Shaw tells her daughter Mary to say the right thing at the right time, but when wealthy Mrs Harding and Mrs Lee visit, Mary repeats private remarks in all the wrong places, embarrassing everyone.',
  '<ul><li>Characters: Mary Shaw, Mrs Shaw, Mrs Harding, Mrs Lee.</li><li>Mary blurts out what she has heard at home about the guests, creating blunders and laughter.</li></ul>',
  '<ul><li>Lesson: think before you speak; tact.</li><li>Form: one-act play with dialogue and stage directions.</li></ul>',
  [['Girl', 'Mary Shaw'], ['Her mother', 'Mrs Shaw'], ['Guests', 'Mrs Harding and Mrs Lee'], ['Genre', 'humorous play']],
  [['blunder', 'careless mistake'], ['embarrass', 'make someone uncomfortable'], ['hilariously', 'in a very funny way'], ['tact', 'saying things sensitively']],
  [['What advice did Mrs Shaw give?', 'say the right thing at the right time'], ['Why is the play funny?', 'Mary says exactly the wrong things to the guests']],
  [['The play is mainly', ['humorous', 'tragic', 'scientific', 'historical'], 0, '']]);
E7(7, Q3, 'My brother’s invention', 'My Brother’s Great Invention', 'The narrator’s brother Anand is always inventing — a water-bag “burglar alarm” drenches Papa — and despite the family’s exasperation, one of his inventions finally proves truly useful, earning praise.',
  '<ul><li>Papa gets soaked by the water-bag alarm; Ma calms things; Anand hides.</li><li>His contraptions cause chaos but show curiosity and problem-solving; eventually an invention works and he is appreciated.</li></ul>',
  '<ul><li>Theme: curiosity, persistence, innovation; Indian inventions (zero, yoga, Ayurveda).</li><li>First-person narration with humour.</li></ul>',
  [['Inventor brother', 'Anand'], ['First failed invention', 'water-bag burglar alarm'], ['Who got wet', 'Papa'], ['Theme', 'curiosity and innovation']],
  [['invention', 'something new created'], ['burglar', 'thief who breaks into houses'], ['sopping wet', 'completely wet'], ['scowling', 'frowning angrily']],
  [['What was the burglar alarm?', 'a water bag that fell on whoever opened the door'], ['What does the story say about inventors?', 'they keep trying despite failures']],
  [['The water bag fell on', ['Papa', 'Anand', 'Ma', 'a burglar'], 0, '']]);
E7(8, Q3, 'Paper boats', 'Paper Boats', 'Tagore’s poem: a child floats paper boats with his name on them, hoping someone in another land will find them; at night he dreams his boats float on under the midnight stars with fairies of sleep.',
  '<ul><li>He writes his name and village in black letters on the boats; fills them with shiuli flowers.</li><li>He imagines strangers finding them and wonders who they are.</li><li>At night, his boats sail in his dreams.</li></ul>',
  '<ul><li>Imagination and longing to connect with the world.</li><li>Poet: Rabindranath Tagore (The Crescent Moon).</li></ul>',
  [['Poet', 'Rabindranath Tagore'], ['Written on the boats', 'his name and village'], ['Flowers in the boats', 'shiuli'], ['The boats sail in his', 'dreams at night']],
  [['launch', 'set afloat'], ['stream', 'small river'], ['fairies of sleep', 'dreams'], ['shiuli', 'night jasmine']],
  [['Why does the child write his name?', 'so someone in a far land will know who he is'], ['What happens in his dreams?', 'his boats sail under the midnight stars']],
  [['Paper Boats is by', ['Tagore', 'Keats', 'Frost', 'Kalam'], 0, '']]);
E7(9, Q3, 'North, South, East, West', 'North, South, East, West', 'Shaana from Rameswaram travels across India with her parents and sends postcards to friends — Himachal and Arunachal, the Rann of Kutch, the North-East and more — describing India’s varied landscapes, foods and cultures.',
  '<ul><li>Postcards from different regions; she learns Arunachal is far east, Himachal north.</li><li>Descriptions of mountains, deserts, rivers, festivals, food and people.</li></ul>',
  '<ul><li>Form: letters/postcards (informal writing).</li><li>Theme: unity in diversity; discovering India.</li></ul>',
  [['Traveller', 'Shaana'], ['Her home', 'Rameswaram island'], ['Form of writing', 'postcards'], ['Arunachal Pradesh is in the', 'east']],
  [['postcard', 'card for a short message by post'], ['diversity', 'variety'], ['landscape', 'look of a region’s land'], ['itinerary', 'travel plan']],
  [['What did Shaana learn about Himachal and Arunachal?', 'one is north, the other far east'], ['How does she share her experiences?', 'through postcards to friends']],
  [['Shaana lives in', ['Rameswaram', 'Shimla', 'Kutch', 'Itanagar'], 0, '']]);
E7(10, Q4, 'The tunnel', 'The Tunnel', 'Ruskin Bond’s story: Suraj waits by a jungle railway tunnel to watch the midday train; he meets the watchman Sunder Singh, spends a night in the watchman’s hut, sees a leopard near the tunnel and learns how the watchman keeps the line safe.',
  '<ul><li>Suraj loves trains; the line disappears into a tunnel in the hillside.</li><li>The old watchman checks the tunnel and lights lamps; a leopard lives nearby and is scared away by the train’s noise.</li><li>Suraj comes to see the train as a dragon and the jungle as alive.</li></ul>',
  '<ul><li>Theme: adventure, nature and coexistence.</li><li>Descriptive imagery (black serpents, dragon).</li></ul>',
  [['Author', 'Ruskin Bond'], ['Boy', 'Suraj'], ['Watchman', 'Sunder Singh'], ['Wild animal near the tunnel', 'leopard'], ['Train compared to', 'a dragon']],
  [['embankment', 'raised stone bank for a railway'], ['shimmered', 'shone with moving light'], ['tunnel', 'underground passage'], ['scrub', 'short trees and bushes']],
  [['What was the watchman’s duty?', 'to check the tunnel and keep the line clear for trains'], ['How did the leopard react to the train?', 'it moved away from the noise']],
  [['The Tunnel is by', ['Ruskin Bond', 'R.K. Narayan', 'Tagore', 'Premchand'], 0, '']]);
E7(11, Q4, 'Travel', 'Travel', 'Edna St. Vincent Millay’s poem: though the railroad track is miles away, the speaker hears every train’s whistle by day and sees its red cinders by night; happy with friends, she would still take any train, no matter where it goes.',
  '<ul><li>Day and night the speaker imagines trains passing.</li><li>She loves her friends, yet longs to travel anywhere.</li></ul>',
  '<ul><li>Theme: wanderlust — the urge to travel.</li><li>Imagery of sound and sight.</li></ul>',
  [['Poet', 'Edna St. Vincent Millay'], ['Distance of the railroad', 'miles away'], ['At night she sees', 'red cinders on the sky'], ['She would take', 'any train, wherever it goes']],
  [['cinders', 'burnt bits from the engine'], ['shrieking', 'high-pitched sound'], ['wanderlust', 'strong desire to travel'], ['railroad', 'railway']],
  [['What does the speaker hear by day?', 'train whistles'], ['What is the poem’s theme?', 'longing to travel']],
  [['The poem expresses', ['a desire to travel', 'fear of trains', 'love of home only', 'anger'], 0, '']]);
E7(12, Q4, 'Conquering the summit', 'Conquering the Summit', 'National volleyball player Arunima Sinha lost a leg in 2011 after being pushed from a train by robbers; with a prosthetic leg and training under Bachendri Pal, she climbed Mount Everest in 2013 — the world’s first female amputee to do so — and later more summits.',
  '<ul><li>Accident at 24; leg amputated; vow to climb Everest.</li><li>Trained with Bachendri Pal (first Indian woman on Everest); summited 21 May 2013.</li><li>Climbed the highest peaks of several continents; Padma Shri.</li></ul>',
  '<ul><li>Theme: courage, determination, resilience.</li><li>Biographical narrative.</li></ul>',
  [['Mountaineer', 'Arunima Sinha'], ['Her sport before the accident', 'volleyball'], ['Everest summit', '21 May 2013'], ['Her mentor', 'Bachendri Pal'], ['She was the first', 'female amputee to climb Everest']],
  [['amputated', 'cut off surgically'], ['prosthetic', 'artificial body part'], ['summit', 'top of a mountain'], ['resilience', 'bouncing back from difficulty']],
  [['What happened to Arunima in 2011?', 'she lost a leg after being pushed from a train'], ['What does her story teach?', 'determination can overcome great obstacles']],
  [['Arunima Sinha climbed', ['Mount Everest', 'Kilimanjaro only', 'K2', 'Kanchenjunga only'], 0, '']]);
E7(13, Q5, 'Homage to soldiers', 'A Homage to Our Brave Soldiers', 'Through letters, two friends share feelings of gratitude to soldiers; one describes visiting the National War Memorial in New Delhi, with its Amar Chakra, names of fallen soldiers and eternal flame, honouring those who sacrificed their lives.',
  '<ul><li>Letter from Bengaluru to a friend about war, sacrifice and freedom.</li><li>National War Memorial (inaugurated 2019, near India Gate): concentric circles — Amar Chakra (eternal flame), Veerta, Tyag, Rakshak Chakras.</li></ul>',
  '<ul><li>Form: informal letters.</li><li>Theme: patriotism and gratitude.</li></ul>',
  [['Memorial visited', 'National War Memorial, New Delhi'], ['Eternal flame circle', 'Amar Chakra'], ['Form', 'letters'], ['Inaugurated', '2019']],
  [['homage', 'public show of respect'], ['sacrifice', 'giving up something precious'], ['memorial', 'structure to remember people'], ['patriotism', 'love for one’s country']],
  [['Why do we honour soldiers?', 'they protect us and sacrifice for our freedom'], ['What is the Amar Chakra?', 'the circle with the eternal flame at the memorial']],
  [['The National War Memorial is in', ['New Delhi', 'Mumbai', 'Bengaluru', 'Kolkata'], 0, '']]);
E7(14, Q5, 'My dear soldiers', 'My Dear Soldiers', 'A poem by Dr A.P.J. Abdul Kalam praising the defenders of India’s borders who stay awake in wind, snow and scorching sun, guarding mountains, deserts, seas and skies, giving their youth to the nation.',
  '<ul><li>Soldiers guard while we sleep, in every season and terrain.</li><li>They are like yogis walking lonely expanses; the nation prays for them.</li></ul>',
  '<ul><li>Theme: gratitude and patriotism.</li><li>Poet: Dr A.P.J. Abdul Kalam (11th President, “Missile Man”).</li></ul>',
  [['Poet', 'Dr A.P.J. Abdul Kalam'], ['Soldiers are compared to', 'yogis'], ['They guard', 'borders, deserts, seas, air'], ['Kalam was India’s', '11th President']],
  [['defender', 'one who protects'], ['sweltering', 'very hot'], ['surveillance', 'close watch'], ['expanse', 'wide open area']],
  [['When do soldiers keep guard?', 'always — even when we are asleep, in all weathers'], ['Why does the poet pray for them?', 'they give their youth to the nation']],
  [['My Dear Soldiers was written by', ['A.P.J. Abdul Kalam', 'Tagore', 'Sarojini Naidu', 'Nehru'], 0, '']]);
E7(15, Q5, 'Rani Abbakka', 'Rani Abbakka', 'Rani Abbakka Chowta, queen of Ullal (coastal Karnataka) in the 16th century, refused to pay tribute to the Portuguese and fought them for decades with an army of all communities; she is honoured as one of India’s earliest freedom fighters.',
  '<ul><li>Tuluva queen of Ullal; skilled in warfare and diplomacy.</li><li>Defied Portuguese demands; won battles, allied with neighbours and the Zamorin of Calicut.</li><li>Betrayed and captured, she is said to have died in prison while still leading a revolt; remembered as Abhaya Rani (fearless queen).</li></ul>',
  '<ul><li>Theme: courage and resistance to colonial power.</li><li>Biographical story of an unsung hero.</li></ul>',
  [['Queen of', 'Ullal (coastal Karnataka)'], ['She fought the', 'Portuguese'], ['Century', '16th'], ['Title', 'Abhaya Rani (fearless queen)']],
  [['vassal', 'ruler under a more powerful lord'], ['coronation', 'crowning ceremony'], ['successor', 'one who comes next'], ['sovereign', 'independent ruler']],
  [['Why did Abbakka fight the Portuguese?', 'she refused to pay tribute and defended her land'], ['Why is she remembered?', 'as an early freedom fighter against colonial powers']],
  [['Rani Abbakka fought the', ['Portuguese', 'British', 'Mughals', 'French'], 0, '']]);
