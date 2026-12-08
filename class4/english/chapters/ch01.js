/*
TOOL:    class4_english
FAMILY:  CBSE_REVISION / Class 4 English (Santoor)
VERSION: 1.0.0
DATE:    2026-12-08
CHAT:    Fill topic gaps in Class I-XII study explorers from NCERT books
CHANGES: 1.0.0 - all 12 chapters of Santoor (4 units), written from the NCERT 2026-27 text
*/
const E4 = (no, part, short, title, one, what, doo, facts, words, qa, quiz, extra) => G9.hum(Object.assign({ no, part, short, title, one, sec: [['What happens', what], ['Think and do', doo]], facts, terms: words, qa, quiz }, extra || {}));
const X1 = 'Unit 1 · My Land', X2 = 'Unit 2 · My Beautiful World', X3 = 'Unit 3 · Fun with Games', X4 = 'Unit 4 · Up High';
E4(1, X1, 'Together we can', 'Together We Can', 'A poem on teamwork: standing together and helping each other, we never fall; win or lose, we share; with hands joined the goal is near and team spirit fills the air.',
  '<ul><li>Team members stand strong, help each other, cheer and sing.</li><li>Winning or losing, they share and trust each other.</li></ul>',
  '<ul><li>Play a team game and list what made your team strong.</li><li>Rhyming pairs: tall–fall, sing–anything, share–there, near–cheer.</li></ul>',
  [['Main idea', 'teamwork'], ['Rhymes with tall', 'fall'], ['Rhymes with near', 'cheer'], ['Win or lose, we always', 'share']],
  [['teamwork', 'working together'], ['overcome', 'win against a difficulty'], ['bond', 'close link'], ['spirit', 'feeling or mood']],
  [['What can teamwork overcome?', 'anything'], ['What fills the air?', 'team spirit and cheer']],
  [['The poem is mainly about', ['teamwork', 'animals', 'food', 'travel'], 0, '']]);
E4(2, X1, 'The tinkling bells', 'The Tinkling Bells', 'Chinna wants to buy tinkling bells for his pet kid Tara but finds his money missing; his mother Kamala comforts him; when a fruit seller gives him extra change by mistake, Chinna honestly returns it — and in the end he buys the bells and ties them round Tara’s neck.',
  '<ul><li>Chinna (Class 4) loves his five-month-old white kid (young goat) Tara.</li><li>At Chacha’s shop the bells cost ₹10, but his money is missing; he goes home sad; mother Kamala consoles him.</li><li>A fruit seller gives him twenty rupees extra by mistake — Chinna returns it honestly.</li><li>Finally he buys the bells and ties them on Tara.</li></ul>',
  '<ul><li>Honesty is the best policy.</li><li>Young of a goat is a <b>kid</b>.</li></ul>',
  [['Chinna’s pet', 'Tara, a kid (young goat)'], ['Price of the bells', '₹10'], ['Chinna’s mother', 'Kamala'], ['Extra money given by mistake', '₹20 by the fruit seller'], ['Value shown', 'honesty']],
  [['tinkling', 'light ringing sound'], ['kid', 'young goat'], ['console', 'comfort someone who is sad'], ['honest', 'truthful']],
  [['Why was Chinna upset?', 'his money was missing so he could not buy the bells'], ['What did Chinna do with the extra money?', 'returned it to the fruit seller']],
  [['A young goat is called a', ['kid', 'calf', 'cub', 'foal'], 0, '']]);
E4(3, X1, 'Be smart, be safe', 'Be Smart, Be Safe', 'A letter of road-safety tips for children: walk on footpaths, cross at zebra crossings, obey traffic lights, wear helmets and seat belts, stay seated in buses and never play on roads.',
  '<ul><li>Use footpaths; cross at zebra crossings after looking right, left, right.</li><li>Signals: red — stop, yellow — wait, green — go.</li><li>Wear a helmet on a cycle/two-wheeler; seat belt in a car; don’t lean out of buses.</li></ul>',
  '<ul><li>Make a road-safety poster.</li><li>Learn traffic signs: school ahead, no horn, pedestrian crossing.</li></ul>',
  [['Red light means', 'stop'], ['Yellow light means', 'wait / get ready'], ['Green light means', 'go'], ['Cross the road at', 'zebra crossing'], ['Wear on a bicycle', 'helmet']],
  [['traffic', 'vehicles moving on roads'], ['pedestrian', 'person walking'], ['zebra crossing', 'striped place to cross a road'], ['signal', 'light that controls traffic']],
  [['How should you cross a road?', 'at a zebra crossing, look both ways, follow signals'], ['Why wear a seat belt?', 'it protects us in an accident']],
  [['Cross the road when the signal is', ['green for pedestrians', 'red for pedestrians', 'flashing', 'off'], 0, '']],
  { match: { pairs: [['red light', 'stop'], ['yellow light', 'wait'], ['green light', 'go'], ['helmet', 'protects head'], ['seat belt', 'keeps you in place']] } });
E4(4, X2, 'One thing at a time', 'One Thing at a Time', 'An old poem advising: work while you work and play while you play; do everything with all your might, because things done by halves are never done right — one thing at a time, done well.',
  '<ul><li>Work and play each have their time.</li><li>Give full attention to what you do; half-done work is never right.</li><li>Do one thing at a time and do it well; don’t waste moments.</li></ul>',
  '<ul><li>Make a timetable for study and play.</li><li>Rhymes: play–way, might–right, well–tell.</li></ul>',
  [['Work while you', 'work'], ['Play while you', 'play'], ['Things done by halves are', 'never done right'], ['Good rule', 'one thing at a time']],
  [['might', 'full strength'], ['halves', 'two equal parts; half-done'], ['moment', 'very short time'], ['useful', 'helpful']],
  [['What does the poet advise?', 'do one thing at a time with full attention'], ['Why are things done by halves not right?', 'they lack full effort and attention']],
  [['“Things done by halves” means', ['work not done completely', 'work done twice', 'work for two people', 'work done fast'], 0, '']]);
E4(5, X2, 'The old stag', 'The Old Stag', 'A kind old stag lives on a hillock with tender grass; when he falls ill, his visiting friends eat all the grass and he grows weaker; realising their mistake, they bring him food, the rain regrows the grass, and they learn nature has enough for all if used wisely (Panchatantra).',
  '<ul><li>The stag greets everyone and loves his grassy hillock.</li><li>He falls ill; friends visit and feast on his tender grass until little is left.</li><li>They realise their mistake, bring him leaves; rain regrows the grass; he recovers.</li><li>Lesson: “Nature has enough for everybody. But we need to use its resources wisely.”</li></ul>',
  '<ul><li>How can we use water, paper and food wisely at school?</li><li>From the Panchatantra.</li></ul>',
  [['Where the stag lived', 'on a hillock with tender grass'], ['Why the grass vanished', 'visitors ate it'], ['Source of the story', 'Panchatantra'], ['Lesson', 'use nature’s resources wisely']],
  [['stag', 'male deer'], ['hillock', 'small hill'], ['lush', 'thick and green'], ['tender', 'soft and fresh'], ['recovery', 'getting well again']],
  [['Why did the stag grow weaker?', 'his friends ate the grass he needed'], ['What did the animals learn?', 'use nature wisely; there is enough for all']],
  [['The story is adapted from the', ['Panchatantra', 'Ramayana', 'Jataka', 'Aesop'], 0, '']]);
E4(6, X2, 'Braille', 'Braille', 'Louis Braille of France lost his sight at three after an accident in his father’s workshop; at a school for blind children he invented, as a teenager, a system of raised dots that lets blind people read and write — Braille.',
  '<ul><li>Aged three, a sharp tool hurt Louis’s eye; infection took the sight of both eyes.</li><li>At school in Paris he learnt from raised-letter books, slow and heavy.</li><li>Inspired by an army “night writing” code, he created a simple six-dot cell system at about 15.</li><li>World Braille Day — 4 January (his birthday).</li></ul>',
  '<ul><li>Feel Braille on lift buttons or medicine boxes.</li><li>Be helpful to visually impaired people.</li></ul>',
  [['Inventor of Braille', 'Louis Braille'], ['Country', 'France'], ['Age when he lost sight', 'three'], ['Dots in a Braille cell', 'six'], ['World Braille Day', '4 January']],
  [['Braille', 'reading system of raised dots'], ['blacksmith', 'person who works with iron'], ['visually impaired', 'unable to see well'], ['invent', 'make something new']],
  [['How did Louis lose his sight?', 'a sharp tool hurt his eye; infection spread'], ['Why is Braille important?', 'blind people can read and write']],
  [['A Braille cell has', ['six dots', 'four dots', 'ten dots', 'two dots'], 0, '']]);
E4(7, X3, 'Fit body, fit mind', 'Fit Body, Fit Mind, Fit Nation', 'A poem about children who stay active — Anant plays hockey, Geeta skates, Lhamo plays guitar, Shabana runs — showing that sports, music and exercise keep body and mind fit, and fit children make a fit nation.',
  '<ul><li>Each child has a favourite activity and practises daily.</li><li>Sports, yoga, music, play — all keep us healthy and happy.</li><li>Fit India Movement encourages everyone to exercise.</li></ul>',
  '<ul><li>Plan 30 minutes of play or exercise daily.</li><li>Name Indian sports: hockey, kabaddi, kho-kho, wrestling.</li></ul>',
  [['Anant plays', 'hockey'], ['Geeta practises', 'skating'], ['Lhamo plays', 'guitar'], ['Fit children make a', 'fit nation']],
  [['fit', 'healthy and strong'], ['graceful', 'moving beautifully'], ['swift', 'fast'], ['practise', 'do again and again to improve']],
  [['How does play help the mind?', 'it makes us happy, fresh and focused'], ['What does Geeta learn from?', 'her mistakes']],
  [['Anant plays', ['hockey', 'cricket', 'football', 'tennis'], 0, '']]);
E4(8, X3, 'The Lagori champions', 'The Lagori Champions', 'A play: Ravi’s cousin Prakash joins friends for a Lagori match; Imran explains the game of seven stones, Prakash knows it as Satoliya in Rajasthan, and together they play and win as a team.',
  '<ul><li>Lagori: seven flat stones stacked; one team knocks them down with a ball, the other rebuilds the stack while dodging the ball.</li><li>Same game, many names: Lagori (Karnataka), Satoliya (Rajasthan), Pithoo.</li><li>The friends include Prakash in the team; they practise and become champions.</li></ul>',
  '<ul><li>Play Lagori in class.</li><li>Find your local name for a traditional game.</li></ul>',
  [['Number of stones in Lagori', 'seven'], ['Name in Rajasthan', 'Satoliya'], ['Ravi’s cousin', 'Prakash'], ['Who explains the game', 'Imran']],
  [['cousin', 'child of your uncle or aunt'], ['stack', 'pile one on top of another'], ['opponent', 'person or team on the other side'], ['champion', 'winner']],
  [['How is Lagori played?', 'knock down seven stacked stones; rebuild them while avoiding the ball'], ['What did the friends learn?', 'the same game has different names in different places']],
  [['Lagori is called Satoliya in', ['Rajasthan', 'Kerala', 'Assam', 'Punjab'], 0, '']]);
E4(9, X3, 'Hekko', 'Hekko', 'Hekko, a traditional team sport of the Mokokchung district of Nagaland, comes from a folk tale of Aami (man) challenging Aakho (tiger); two teams of eleven push and catch inside a circle until players surrender by saying “Joko”.',
  '<ul><li>“Hek” = challenge, “ko” = tiger: Hekko means “challenging the tiger”.</li><li>Folk story: humans and animals argued about superiority; humans challenged the tiger.</li><li>Game: Aami team forms a human chain inside a circle; Aakho players enter to push them out; caught Aakho players say “Joko” (surrender).</li></ul>',
  '<ul><li>Find traditional games from the North-East.</li><li>Play fairly; respect the other team.</li></ul>',
  [['Hekko is from', 'Nagaland (Mokokchung)'], ['Hekko means', 'challenging the tiger'], ['Aami', 'the man'], ['Aakho', 'the tiger'], ['Players per team', '11'], ['Word for surrender', 'Joko']],
  [['challenge', 'invite to compete'], ['superiority', 'being better than others'], ['surrender', 'give up'], ['folk story', 'traditional tale of a community']],
  [['How does an Aami player get out?', 'by being pushed out of the circle'], ['What does “Joko” mean?', 'surrender']],
  [['Hekko is played in', ['Nagaland', 'Gujarat', 'Kerala', 'Punjab'], 0, '']]);
E4(10, X4, 'The swing', 'The Swing', 'R.L. Stevenson’s poem: going up in a swing into the blue air is the pleasantest thing a child can do — over the wall you see rivers, trees and cattle in the countryside, then down to the green garden.',
  '<ul><li>Up in the swing, the child sees far over the wall — rivers, trees, cattle, the countryside.</li><li>Then down again past the garden and brown roof — up and down.</li><li>Poet: Robert Louis Stevenson.</li></ul>',
  '<ul><li>Describe what you can see from a high place.</li><li>Rhymes: swing–thing, blue–do, wall–all.</li></ul>',
  [['Poet', 'Robert Louis Stevenson'], ['Pleasantest thing a child can do', 'go up in a swing'], ['What the child sees', 'rivers, trees, cattle, countryside'], ['Colour of the air', 'blue']],
  [['pleasant', 'nice, enjoyable'], ['countryside', 'land outside towns'], ['cattle', 'cows and oxen'], ['swing', 'seat hung by ropes that moves to and fro']],
  [['What can the child see from the swing?', 'rivers, trees, cattle and the countryside'], ['Why does the child love swinging?', 'it feels like flying and you can see far']],
  [['The poet of “The Swing”', ['R.L. Stevenson', 'Rabindranath Tagore', 'Sarojini Naidu', 'William Wordsworth'], 0, '']]);
E4(11, X4, 'Magical mountains', 'A Journey to the Magical Mountains', 'Minam, who lives at the foot of the Himalayas, walks with her grandfather (once a Sherpa) to the mountains — flowers, birds, a clear river lunch, yaks and mountain goats, and her first sight of snow — and promises to protect the mountains.',
  '<ul><li>She packs rotis with achaar, water and apples; they eat by a clear river.</li><li>They see yaks (milk, wool, carry loads) and mountain goats, and Minam sees snow for the first time.</li><li>She promises to care for the mountains.</li></ul>',
  '<ul><li>What can we learn from elders?</li><li>Animals that help people: yak, camel, ox, horse.</li></ul>',
  [['Girl in the story', 'Minam'], ['Her grandfather was once a', 'Sherpa'], ['Animals giving milk and wool in the mountains', 'yaks'], ['Mountains in the story', 'Himalayas']],
  [['Sherpa', 'mountain people of Nepal/Himalayas, famous guides'], ['yak', 'long-haired mountain ox'], ['journey', 'trip'], ['snow', 'frozen white flakes']],
  [['What did Minam pack?', 'rotis with achaar, water bottles and apples'], ['How do yaks help mountain people?', 'milk, wool, carrying loads']],
  [['Minam’s grandfather was a', ['Sherpa', 'soldier', 'farmer', 'teacher'], 0, '']]);
E4(12, X4, 'Maheshwar', 'Maheshwar', 'A play: Chachi tells Aarav and Ananya about the Maheshwar (Ahilya) Fort on the Narmada in Madhya Pradesh, built by Queen Ahilyabai Holkar, a wise ruler who built temples, schools and wells; the town is also famous for Maheshwari sarees.',
  '<ul><li>Fort on a hill by the Narmada, about 95 km from Indore; famous for overhanging balconies.</li><li>Queen Ahilyabai of the Holkar family ruled with kindness and wisdom; a tall statue of her stands before the palace.</li><li>Maheshwari handloom sarees; ghats on the river.</li></ul>',
  '<ul><li>Find a historical monument near you.</li><li>Women rulers of India: Ahilyabai, Rani Lakshmibai, Rani Durgavati.</li></ul>',
  [['Fort built by', 'Queen Ahilyabai Holkar'], ['River at Maheshwar', 'Narmada'], ['State', 'Madhya Pradesh'], ['Famous feature', 'overhanging balconies'], ['Handloom from the town', 'Maheshwari sarees']],
  [['fort', 'strong building to protect a place'], ['majestic', 'grand'], ['balcony', 'platform jutting out from a wall'], ['heritage', 'valuable things from the past']],
  [['What kind of ruler was Ahilyabai?', 'kind and wise; built temples, schools, wells'], ['Where is Maheshwar?', 'on the Narmada in Madhya Pradesh, near Indore']],
  [['Maheshwar is on the river', ['Narmada', 'Ganga', 'Godavari', 'Yamuna'], 0, '']]);
