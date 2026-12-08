/*
TOOL:    class5_english
FAMILY:  CBSE_REVISION / Class 5 English (Santoor)
VERSION: 1.0.0
DATE:    2026-12-08
CHAT:    Fill topic gaps in Class I-XII study explorers from NCERT books
CHANGES: 1.0.0 - all 10 chapters of Santoor (5 units), written from the NCERT 2026-27 text
*/
const E5 = (no, part, short, title, one, what, doo, facts, words, qa, quiz, extra) => G9.hum(Object.assign({ no, part, short, title, one, sec: [['What happens', what], ['Think and do', doo]], facts, terms: words, qa, quiz }, extra || {}));
const Y1 = 'Unit 1 · Let’s Have Fun', Y2 = 'Unit 2 · My Colourful World', Y3 = 'Unit 3 · Water', Y4 = 'Unit 4 · Ups and Downs', Y5 = 'Unit 5 · Work is Worship';
E5(1, Y1, 'Papa’s spectacles', 'Papa’s Spectacles', 'A funny poem: Papa searches everywhere for his only pair of spectacles — pockets, under the chair, near the TV — and cannot read, watch TV or cut vegetables, until the child points out they are on his head.',
  '<ul><li>Papa has lost his spectacles; without them he cannot read the newspaper, watch TV or cut vegetables.</li><li>He checks pockets, under the chair and everywhere.</li><li>The joke: the spectacles were with him all along — on his head!</li></ul>',
  '<ul><li>Share a funny time when you lost something.</li><li>Rhymes: everywhere–pair, TV–be, chair–there.</li></ul>',
  [['What Papa lost', 'his spectacles'], ['How many pairs he had', 'only one'], ['Things he could not do', 'read, watch TV, cut vegetables'], ['Where they were', 'on his head']],
  [['spectacles', 'glasses for the eyes'], ['search', 'look carefully for'], ['glance', 'quick look'], ['pair', 'set of two']],
  [['Why couldn’t Papa read?', 'he had lost his spectacles'], ['Why is the poem funny?', 'the spectacles were on his own head']],
  [['Papa’s spectacles were finally found', ['on his head', 'under the chair', 'in his pocket', 'near the TV'], 0, '']]);
E5(2, Y1, 'Gone with the scooter', 'Gone with the Scooter', 'Gopi finds a hockey ball in his garden and honestly asks his friends whose it is; several friends claim it and argue, a game starts, and in the end the ball goes off with a scooter — leaving everyone laughing.',
  '<ul><li>On a summer afternoon Gopi hears a thud, searches the garden and finds a white hockey ball.</li><li>He decides not to keep it and asks friends at the playground; Manoj lost one four months ago, Ramani and Deepak also claim it.</li><li>The friends start playing; the ball ends up gone with a scooter and they all burst out laughing.</li></ul>',
  '<ul><li>What would you do if you found something that is not yours?</li><li>Words: dribble, rustling, grab, boast, thud.</li></ul>',
  [['Boy who found the ball', 'Gopi'], ['Kind of ball', 'hockey ball'], ['Where it was found', 'on a heap of dry leaves in the garden'], ['Value shown by Gopi', 'honesty']],
  [['rustling', 'soft dry sound'], ['thud', 'dull sound of something falling'], ['boast', 'talk proudly about yourself'], ['grab', 'take quickly'], ['dribble', 'move a ball with small touches']],
  [['Why didn’t Gopi keep the ball?', 'it was not his; he wanted to return it to the owner'], ['How did the story end?', 'the ball went off with a scooter and everyone laughed']],
  [['Gopi found a', ['hockey ball', 'football', 'cricket ball', 'tennis ball'], 0, '']]);
E5(3, Y2, 'The rainbow', 'The Rainbow', 'Christina Rossetti’s poem: boats and ships sail on rivers and seas, but clouds sailing in the sky are prettier; bridges cross rivers, but the rainbow is a bridge to heaven, higher than the trees, building a road from earth to sky.',
  '<ul><li>Clouds are prettier than boats and ships.</li><li>The rainbow (“the bow that bridges heaven”) is prettier than any bridge on a river — a road from earth to sky.</li><li>Poet: Christina Rossetti.</li></ul>',
  '<ul><li>When do we see a rainbow? (Sun and rain together.)</li><li>Colours: VIBGYOR.</li></ul>',
  [['Poet', 'Christina Rossetti'], ['Prettier than ships', 'clouds sailing in the sky'], ['The bow that bridges heaven', 'the rainbow'], ['Rainbow appears with', 'sunshine and rain']],
  [['bow', 'curved shape like a rainbow'], ['overtops', 'rises above'], ['heaven', 'the sky above'], ['pretty', 'nice to look at']],
  [['What does the poet compare clouds with?', 'boats and ships'], ['Why is the rainbow special?', 'it is a bridge from earth to sky']],
  [['The poem is by', ['Christina Rossetti', 'R.L. Stevenson', 'Tagore', 'Wordsworth'], 0, '']]);
E5(4, Y2, 'The wise parrot', 'The Wise Parrot', 'A merchant keeps a clever parrot in a golden cage; travelling, he gives its greetings to wild parrots, and one drops as if dead; when he tells his pet, it too drops “dead” — he lays it on the windowsill, and it flies away free, having learnt the trick from its friend.',
  '<ul><li>The parrot longs to fly; the merchant refuses to free it.</li><li>In a forest a wild parrot falls “dead” on hearing the greetings.</li><li>Back home the pet does the same; the sad merchant places it on the windowsill — it flies off: “My friend showed me how I could escape.”</li></ul>',
  '<ul><li>Freedom matters to every living being.</li><li>Story adapted from Rumi.</li></ul>',
  [['Parrot’s cage', 'made of gold'], ['What the parrot wanted', 'to fly free in the sky'], ['How it escaped', 'pretended to be dead'], ['Who taught it', 'a wild parrot (its friend)']],
  [['merchant', 'trader'], ['distressed', 'very upset'], ['perch', 'sit on a branch or rod'], ['windowsill', 'ledge at the bottom of a window'], ['sighed', 'let out a long breath of sadness']],
  [['What message did the parrot send?', 'greetings to its friends from its cage'], ['How did the parrot escape?', 'it pretended to be dead and flew off from the windowsill']],
  [['The parrot escaped by', ['pretending to be dead', 'breaking the cage', 'biting the merchant', 'singing a song'], 0, '']]);
E5(5, Y3, 'The frog', 'The Frog', 'A poem in which a frog describes itself — living in ponds and rain, hopping in muddy drains, swimming as a tadpole, flicking its tongue to catch food, living on land and in water.',
  '<ul><li>Life cycle: egg → tadpole (swims like a fish) → frog.</li><li>It catches insects with a quick tongue; it lives on land and water (amphibian).</li></ul>',
  '<ul><li>Draw the frog’s life cycle.</li><li>Why do we hear frogs in the rainy season?</li></ul>',
  [['Young frog', 'tadpole'], ['Frog catches food with its', 'tongue'], ['Lives on land and in water', 'amphibian'], ['Frog moves by', 'hopping']],
  [['tadpole', 'young frog living in water'], ['amphibian', 'animal living on land and in water'], ['flick', 'quick movement'], ['damp', 'slightly wet']],
  [['Where does the frog live?', 'ponds, rain, muddy drains, damp places — land and water'], ['How does a frog catch food?', 'by flicking its sticky tongue']],
  [['A young frog is a', ['tadpole', 'cub', 'larva', 'kid'], 0, '']],
  { steps: { title: 'Frog life cycle', list: ['Eggs in water', 'Tadpole', 'Tadpole with legs', 'Young frog', 'Adult frog'] } });
E5(6, Y3, 'What a tank!', 'What a Tank!', 'India has an old tradition of water conservation — ooranis in Tamil Nadu, Panam Keni wells in Kerala, tankas in Rajasthan — and today Punjab’s villages are famous for overhead water tanks shaped like footballs, aeroplanes, flowers and roosters.',
  '<ul><li>Old water structures stored water, prevented floods and brought people together.</li><li>Ooranis (Tamil Nadu), Panam Keni (Kerala), tankas (Rajasthan, underground, water for 6–7 months).</li><li>Punjab’s rooftop tanks show family pride and stories in unique shapes.</li></ul>',
  '<ul><li>Save water: close taps, harvest rainwater, reuse water.</li><li>Design your own water-tank shape.</li></ul>',
  [['Ooranis are in', 'Tamil Nadu'], ['Panam Keni wells are in', 'Kerala'], ['Tankas are in', 'Rajasthan'], ['State with unusual overhead tanks', 'Punjab']],
  [['conservation', 'careful saving'], ['overhead tank', 'water tank on the roof'], ['unique', 'one of a kind'], ['heritage', 'things from the past we value']],
  [['Name traditional water structures.', 'ooranis, Panam Keni, tankas'], ['Why are Punjab’s tanks special?', 'they are shaped like aeroplanes, footballs, roosters, flowers']],
  [['Tankas are found in', ['Rajasthan', 'Kerala', 'Punjab', 'Assam'], 0, '']]);
E5(7, Y4, 'Gilli danda', 'Gilli Danda', 'A poem about playing the traditional game gilli danda — friends gather, hit the small gilli with the stick (danda), count and run, never quit and play with joy.',
  '<ul><li>The danda (long stick) strikes the gilli (small tapered stick), which flies up; players count and run.</li><li>A traditional Indian game needing only sticks and open ground.</li></ul>',
  '<ul><li>Play safely, away from windows and people.</li><li>Other traditional games: kho-kho, kabaddi, pithoo, marbles.</li></ul>',
  [['Long stick', 'danda'], ['Small stick', 'gilli'], ['Type of game', 'traditional Indian'], ['Spirit of the poem', 'joy and never quitting']],
  [['traditional', 'passed down from long ago'], ['swing', 'move the stick to hit'], ['quit', 'stop or give up'], ['playground', 'place for games']],
  [['What do you need to play gilli danda?', 'a danda and a gilli'], ['How do the friends feel?', 'joyful and free']],
  [['The small stick is the', ['gilli', 'danda', 'bat', 'wicket'], 0, '']]);
E5(8, Y4, 'The Panchayat’s decision', 'The Decision of the Panchayat', 'A farmer buys his neighbour’s well, but the cunning neighbour says he sold only the well, not the water; the Panchayat rules that if the water is his, he must remove it from the farmer’s well at once — so the cheat apologises and pays a fine.',
  '<ul><li>The hardworking farmer buys a third field and the well next to it.</li><li>The neighbour blocks him: “I sold the well, not the water.”</li><li>The chief calls the Panchayat under the banyan tree; its judgement: keep your water out of his well or it belongs to the well’s owner.</li><li>The neighbour pays a fine and apologises; villagers praise the Panchayat’s wisdom.</li></ul>',
  '<ul><li>Cheating does not pay; wisdom wins.</li><li>The Panchayat is village self-government.</li></ul>',
  [['What the farmer bought', 'a well'], ['Neighbour’s claim', 'he sold the well, not the water'], ['Who solved the problem', 'the Panchayat'], ['Where they met', 'under the banyan tree'], ['Punishment', 'fine and apology']],
  [['panchayat', 'village council'], ['cunning', 'clever in a bad way'], ['adamant', 'refusing to change one’s mind'], ['apologise', 'say sorry'], ['wisdom', 'good sense']],
  [['How did the Panchayat solve the problem?', 'told the neighbour to remove his water from the well or lose it'], ['What lesson does the story teach?', 'cheating leads nowhere; justice comes through wisdom']],
  [['The neighbour said he sold only the', ['well', 'water', 'field', 'house'], 0, '']]);
E5(9, Y5, 'Vocation', 'Vocation', 'Rabindranath Tagore’s poem: a child going to school envies the bangle hawker who has no hurry, the gardener who can play with mud and the watchman who stays up at night — and wishes to be each of them.',
  '<ul><li>Morning: the hawker crying “Bangles, crystal bangles!” has no place to go, no time to return — the child wishes to be a hawker.</li><li>Afternoon: the gardener digging, dusty, never scolded — the child wishes to be a gardener.</li><li>Night: the watchman walking with his lantern, never going to bed — the child wishes to be a watchman.</li></ul>',
  '<ul><li>Every job has value; what job would you like?</li><li>Poet: Rabindranath Tagore (Nobel Prize 1913).</li></ul>',
  [['Poet', 'Rabindranath Tagore'], ['Morning wish', 'to be a hawker'], ['Afternoon wish', 'to be a gardener'], ['Night wish', 'to be a watchman'], ['Hawker sells', 'crystal bangles']],
  [['vocation', 'work or job'], ['hawker', 'person who sells things on the street'], ['gong', 'metal plate that makes a loud sound'], ['lantern', 'covered lamp']],
  [['Why does the child envy the hawker?', 'he has no hurry, no fixed place or time'], ['What does the gardener do?', 'digs in the mud; nobody scolds him for getting dirty']],
  [['The poem was written by', ['Rabindranath Tagore', 'Sarojini Naidu', 'Christina Rossetti', 'Ruskin Bond'], 0, '']]);
E5(10, Y5, 'Glass bangles', 'Glass Bangles', 'Ravi, a skilled glass artisan of Firozabad (Uttar Pradesh), makes bangles in his family workshop; his daughter Ananya brings innovative new designs, their bangles become popular at Diwali, and the whole artisan community benefits.',
  '<ul><li>Firozabad is famous for glassware and glass bangles.</li><li>Process: heat glass in a furnace, shape into bangles, add colours and designs, cool.</li><li>Ananya, after her studies, adds modern designs; demand rises at Diwali; the community prospers.</li></ul>',
  '<ul><li>Respect craftspeople; buy local.</li><li>Think of new designs for bangles.</li></ul>',
  [['Town famous for glass bangles', 'Firozabad'], ['State', 'Uttar Pradesh'], ['Glass is heated in a', 'furnace'], ['Ravi’s daughter', 'Ananya'], ['Festival with high demand', 'Diwali']],
  [['artisan', 'skilled craftsperson'], ['furnace', 'very hot oven'], ['workshop', 'place where things are made'], ['innovative', 'new and creative']],
  [['How are glass bangles made?', 'heat glass in a furnace, shape it, colour and decorate, cool'], ['How did Ananya help?', 'she brought new, modern designs']],
  [['Firozabad is in', ['Uttar Pradesh', 'Rajasthan', 'Gujarat', 'Bihar'], 0, '']]);
