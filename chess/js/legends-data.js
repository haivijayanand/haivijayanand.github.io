/*
TOOL: Chess Studio – Legends: players and annotated games
FAMILY: chess
VERSION: 1.0.0
DATE: 2026-12-03
CHAT: Chess section for GitHub – board, analyser, play vs computer
CHANGES: Initial – 11 players from Morphy to Carlsen, one signature game each with original notes at the turning points; game scores checked against published sources and replayed with chess.js; notes checked with Stockfish
*/
// Notes are original. Game scores are historical facts; each was replayed move by move to confirm it is legal and complete.
// winner: the side you play in "Guess the move" mode.

export const PLAYERS = [
{
  id: 'morphy', name: 'Paul Morphy', life: '1837–1884', country: 'United States', title: 'Unofficial world’s best player, 1858–59',
  era: 'Romantic era', style: 'Lightning development, open lines, and sacrifices that follow naturally from a lead in time.',
  bio: [
    'Morphy grew up in New Orleans and learned the game by watching his father and uncle. At the First American Chess Congress in 1857 he swept the field, then sailed to Europe and beat its leading masters, including Adolf Anderssen, in 1858.',
    'He understood earlier than anyone that in open positions the side with more pieces in play wins, and that a pawn or even a piece is a fair price for that. After his European tour he gave up serious chess while still in his early twenties.'
  ],
  games: [{
    id: 'opera', title: 'The Opera Game', white: 'Paul Morphy', black: 'Duke Karl of Brunswick and Count Isouard (consulting)', event: 'Casual game, Paris Opera house', date: '1858', result: '1-0', winner: 'w', eco: 'C41',
    summary: 'Played in a box at the Paris Opera against two aristocrats consulting together. In 17 moves Morphy shows every principle of the open game: develop with tempo, castle, open lines, and attack the king before the opponent is ready.',
    lessons: ['Do not grab material while your pieces are still at home.', 'A pinned piece is a target: pile up on it.', 'Remove the defender, then deliver the blow.'],
    pgn: `1. e4 e5 2. Nf3 d6 {The Philidor Defence. Solid, but it shuts in the bishop on f8, so Black's development is slow from the start.} 3. d4 Bg4 {A pin that soon has to be traded. The modern 3...exd4 keeps more options.} 4. dxe5 Bxf3 {Black gives up the bishop pair to avoid losing a pawn: 4...dxe5? 5.Qxd8+ Kxd8 6.Nxe5 wins the e5 pawn and leaves the king in the centre.} (4... dxe5 5. Qxd8+ Kxd8 6. Nxe5) 5. Qxf3 dxe5 6. Bc4 {Now Qxf7 mate is threatened.} Nf6 {Blocks the f-file and defends f7.} 7. Qb3 {A double attack: f7 and b7 are both hit.} Qe7 {Defends f7 but blocks the bishop on f8 again. Black still has only one minor piece out.} 8. Nc3 {Morphy prefers development to the b7 pawn. After 8.Qxb7 Qb4+ the queens come off and most of White's advantage is gone.} (8. Qxb7 Qb4+ 9. Qxb4 Bxb4+) 8... c6 9. Bg5 {Every white move brings a new piece into play. The knight on f6 is pinned to the queen.} b5 {Black wants to chase the bishop away, but this opens lines towards his own king.} 10. Nxb5 {The first sacrifice. A knight for two pawns – and the b-file and the a4–e8 diagonal are opened.} cxb5 11. Bxb5+ Nbd7 12. O-O-O {Castling brings the rook to d1 with a direct attack on the pinned knight on d7. White's development is complete; Black's kingside pieces have not moved.} Rd8 13. Rxd7 {The second sacrifice: remove a defender.} Rxd7 14. Rd1 {More pressure on the pinned rook. Every white piece is now in the attack.} Qe6 {Black unpins the knight on f6 so it can recapture on d7.} 15. Bxd7+ Nxd7 16. Qb8+ {The famous finish: the queen is offered to drag the knight away from d7, the square that guards d8.} Nxb8 17. Rd8# {Mate with a rook supported by the bishop on g5. Morphy finished with only two pieces left – but they were the two that mattered.} 1-0`
  }]
},
{
  id: 'lasker', name: 'Emanuel Lasker', life: '1868–1941', country: 'Germany', title: 'World Champion 1894–1921',
  era: 'Classical era', style: 'A practical fighter who chose the move that was hardest for this opponent, and a superb defender.',
  bio: [
    'Lasker took the world title from Wilhelm Steinitz in 1894 and held it for 27 years – longer than anyone before or since. He also earned a doctorate in mathematics and wrote on philosophy.',
    'He saw chess as a struggle between two people rather than a search for perfect moves, and was famous for steering games into positions his opponent disliked.'
  ],
  games: [{
    id: 'bauer', title: 'The double bishop sacrifice', white: 'Emanuel Lasker', black: 'Johann Bauer', event: 'Amsterdam', date: '1889', result: '1-0', winner: 'w', eco: 'A03',
    summary: 'A quiet Bird’s Opening turns into one of the most copied combinations in chess: both bishops are given up to strip the king, and a rook lift and a queen fork win the material back with interest.',
    lessons: ['Bishops aimed at h7 and g7 can both be sacrificed when the queen and a rook can follow.', 'The rook lift along the third rank is a key attacking pattern.', 'After a king hunt, look for a double attack that wins back the material.'],
    pgn: `1. f4 {Bird's Opening: White claims e5 and prepares a kingside build-up.} d5 2. e3 Nf6 3. b3 e6 4. Bb2 Be7 5. Bd3 {Both white bishops now point at the black kingside – the key to everything that follows.} b6 6. Nc3 Bb7 7. Nf3 Nbd7 8. O-O O-O 9. Ne2 c5 10. Ng3 {The knight heads for h5 or f5.} Qc7 11. Ne5 Nxe5 12. Bxe5 Qc6 13. Qe2 a6 {A slow move. Black should have covered h5 and f5 with 13...g6; now the attack starts at once.} 14. Nh5 {Removes the knight on f6, the main defender of h7.} Nxh5 15. Bxh7+ {The first bishop sacrifice.} Kxh7 16. Qxh5+ Kg8 17. Bxg7 {The second bishop goes. The pawn cover in front of the black king vanishes.} Kxg7 18. Qg4+ Kh7 19. Rf3 {The rook lift: Rh3 mate is threatened.} e5 {The only defence. It clears the sixth rank so the queen can reach h6.} 20. Rh3+ Qh6 21. Rxh6+ Kxh6 22. Qd7 {The point of the whole combination: a double attack on the two bishops on e7 and b7. White wins one of them and ends up ahead in material.} Bf6 23. Qxb7 Kg7 24. Rf1 {The second rook joins in.} Rab8 25. Qd7 Rfd8 26. Qg4+ Kf8 27. fxe5 Bg7 28. e6 {The pawn cuts the black king off from the queenside.} Rb7 29. Qg6 f6 30. Rxf6+ {A last sacrifice opens the way to the king.} Bxf6 31. Qxf6+ Ke8 32. Qh8+ Ke7 33. Qg7+ Kxe6 34. Qxb7 {White collects a rook with a queen fork. The rest is simple.} Rd6 35. Qxa6 d4 36. exd4 cxd4 37. h4 {The h-pawn will promote.} d3 38. Qxd3 {Black resigned. The same double sacrifice later won many famous games – for example Tarrasch's against Nimzowitsch at St Petersburg in 1914.} 1-0`
  }]
},
{
  id: 'capablanca', name: 'José Raúl Capablanca', life: '1888–1942', country: 'Cuba', title: 'World Champion 1921–1927',
  era: 'Classical era', style: 'Effortless clarity: simple moves, perfect piece placement, and peerless endgames.',
  bio: [
    'Capablanca learned the moves at four by watching his father play in Havana. He beat Lasker for the world title in 1921 without losing a game and lost it to Alekhine in 1927.',
    'He seemed to find good moves without calculation and lost remarkably few games in his best years. His book Chess Fundamentals is still recommended to improving players.'
  ],
  games: [{
    id: 'marshall', title: 'Refuting the Marshall Attack', white: 'José Raúl Capablanca', black: 'Frank Marshall', event: 'New York, Manhattan Chess Club', date: '1918', result: '1-0', winner: 'w', eco: 'C89',
    summary: 'Marshall unveils a new gambit in the Ruy Lopez. Capablanca takes the pawn, defends calmly while Black throws everything at his king, walks the king to the queenside, and wins with a passed pawn.',
    lessons: ['When you accept a gambit, defend with development, not panic.', 'A king can walk to safety if the opponent’s pieces cannot follow.', 'Once the attack is over, extra material and a passed pawn decide.'],
    pgn: `1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 O-O 8. c3 d5 {The Marshall Attack, played here in a major game for the first time. Black gives a pawn to open lines against the white king.} 9. exd5 Nxd5 10. Nxe5 {Capablanca accepts the challenge.} Nxe5 11. Rxe5 Nf6 {Later players found 11...c6 stronger; this original version is easier for White.} 12. Re1 Bd6 {The bishop aims at h2.} 13. h3 Ng4 {Black keeps attacking: taking the knight would open the h-file for the queen.} 14. Qf3 {A calm reply that guards the kingside and eyes f7.} Qh4 15. d4 {Opens the way for the c1 bishop. Capablanca does not rush to grab more.} Nxf2 {The knight crashes in, but Capablanca had seen this and judged that the attack would run out of fuel.} 16. Re2 {The rook guards the second rank.} Bg4 {More fuel for the fire.} 17. hxg4 Bh2+ 18. Kf1 Bg3 19. Rxf2 {White gives back the exchange to kill the attack.} Qh1+ 20. Ke2 Bxf2 21. Bd2 {Development first. The white king will now walk to safety on the queenside.} Bh4 22. Qh3 Rae8+ 23. Kd3 Qf1+ 24. Kc2 {The king has escaped. White has a piece for two pawns and Black's attack is over.} Bf2 25. Qf3 Qg1 26. Bd5 {The bishop is superb on d5, hitting f7 and covering the long diagonal.} c5 27. dxc5 Bxc5 28. b4 Bd6 29. a4 {Opening the queenside where White's pieces are stronger.} a5 30. axb5 axb4 31. Ra6 {The last white piece joins in.} bxc3 32. Nxc3 Bb4 33. b6 {A passed pawn marches.} Bxc3 34. Bxc3 h6 35. b7 Re3 36. Bxf7+ {Black resigned: White forces mate in a few moves.} 1-0`
  }]
},
{
  id: 'alekhine', name: 'Alexander Alekhine', life: '1892–1946', country: 'Russia, later France', title: 'World Champion 1927–1935 and 1937–1946',
  era: 'Classical era', style: 'Dynamic, deeply prepared, and relentless – he built pressure until the position broke.',
  bio: [
    'Born in Moscow, Alekhine emigrated after the revolution and later became a French citizen. He took the title from Capablanca in 1927, lost it to Max Euwe in 1935 and won it back two years later.',
    'His tournament wins at San Remo 1930 and Bled 1931 are among the most dominant in history. He died in 1946 while still world champion.'
  ],
  games: [{
    id: 'nimzowitsch', title: 'Alekhine’s Gun', white: 'Alexander Alekhine', black: 'Aron Nimzowitsch', event: 'San Remo', date: '1930', result: '1-0', winner: 'w', eco: 'C17',
    summary: 'Against one of the deepest strategic thinkers of the era, Alekhine wins space on the queenside, pins a knight, and lines up two rooks and the queen on one file. Black ends up with no useful move at all.',
    lessons: ['Space on one wing lets you bring more pieces there than the opponent can.', 'A pinned piece can be attacked again and again.', 'Doubling rooks with the queen behind them – Alekhine’s Gun – multiplies pressure on a file.'],
    pgn: `1. e4 e6 2. d4 d5 3. Nc3 Bb4 {The French Winawer.} 4. e5 c5 5. Bd2 Ne7 6. Nb5 {An unusual idea: the knight aims for d6, a hole in the French structure.} Bxd2+ 7. Qxd2 O-O 8. c3 b6 9. f4 {The e5 pawn is now rock solid.} Ba6 {Black plans to trade his bad light-squared bishop – a standard French idea.} 10. Nf3 Qd7 11. a4 {Supports the knight on b5, so that after ...Bxb5 White can recapture with the a-pawn.} Nbc6 12. b4 {Grabs space and opens the c-file. White's whole game will now be on the queenside.} cxb4 13. cxb4 Bb7 {The bishop goes back – a sign that Black's plan has failed.} 14. Nd6 {The knight lands on d6.} f5 15. a5 Nc8 16. Nxb7 {White trades the knight for the bishop, leaving Black with weak light squares.} Qxb7 17. a6 {Drives the queen away and fixes b7 and c6 as weak squares.} Qf7 18. Bb5 {Pins the knight on c6. From now on everything revolves around this pin.} N8e7 19. O-O h6 20. Rfc1 Rfc8 21. Rc2 Qe8 22. Rac1 Rab8 23. Qe3 Rc7 24. Rc3 Qd7 25. R1c2 Kf8 26. Qc1 {Alekhine's Gun: two rooks in front and the queen behind them on the c-file, all aimed at the pinned knight.} Rbc8 27. Ba4 {The bishop steps back, inviting ...b5.} b5 28. Bxb5 Ke8 29. Ba4 Kd8 30. h4 {With everything tied up, White can even make useful moves on the other wing.} h5 31. Kh2 g6 32. g3 {Black resigned. Every black piece is tied to the defence of c6, and any move loses material – Black is practically in zugzwang with most pieces still on the board.} 1-0`
  }]
},
{
  id: 'botvinnik', name: 'Mikhail Botvinnik', life: '1911–1995', country: 'Soviet Union', title: 'World Champion 1948–1957, 1958–1960, 1961–1963',
  era: 'Soviet school', style: 'Scientific preparation, deep strategic plans, and exact calculation at the critical moment.',
  bio: [
    'Botvinnik won the 1948 match-tournament for the title left vacant by Alekhine’s death, and twice regained it in return matches. He was also an electrical engineer who worked on computer chess.',
    'He treated chess preparation as research and later ran a famous school whose pupils included Karpov, Kasparov and Kramnik.'
  ],
  games: [{
    id: 'avro', title: 'The AVRO masterpiece', white: 'Mikhail Botvinnik', black: 'José Raúl Capablanca', event: 'AVRO tournament, Rotterdam', date: '1938-11-22', result: '1-0', winner: 'w', eco: 'E49',
    summary: 'Botvinnik accepts doubled pawns for a big centre, lets Capablanca win a queenside pawn, and uses the time to create a passed e-pawn. A bishop sacrifice and a knight sacrifice then force it through.',
    lessons: ['Doubled pawns can be a fair price for central control and open lines.', 'A passed pawn supported by the queen is a powerful weapon.', 'Deflection: lure the blockading piece away from the pawn’s path.'],
    pgn: `1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. e3 d5 5. a3 Bxc3+ 6. bxc3 {White accepts doubled c-pawns in return for the bishop pair and a strong centre.} c5 7. cxd5 exd5 8. Bd3 O-O 9. Ne2 b6 10. O-O Ba6 {Capablanca trades off White's good bishop.} 11. Bxa6 Nxa6 12. Bb2 {The bishop looks passive here; it will come to life on a3 at the decisive moment.} Qd7 13. a4 Rfe8 14. Qd3 c4 {Black locks the queenside and plans to win the a4 pawn. In return White gets a free hand in the centre.} 15. Qc2 Nb8 16. Rae1 Nc6 17. Ng3 Na5 18. f3 {Preparing e4 – the plan that Black's queenside play cannot stop.} Nb3 19. e4 Qxa4 {Black wins a pawn, but his queen and knight are far from the kingside.} 20. e5 Nd7 21. Qf2 g6 22. f4 f5 23. exf6 Nxf6 24. f5 {The f-pawn breaks through and leaves White with a protected passed e-pawn.} Rxe1 25. Rxe1 Re8 26. Re6 {The rook is safe on e6 and invites a trade that helps White.} Rxe6 27. fxe6 Kg7 28. Qf4 Qe8 29. Qe5 {Later analysts showed 29.Qc7+ first was even stronger, and Black could have resisted longer with 29...h6.} Qe7 {The queen blockades the pawn – but only for a moment.} 30. Ba3 {The famous deflection: the bishop is offered to pull the black queen off the e7 square.} Qxa3 31. Nh5+ {A second sacrifice opens the way for the queen.} gxh5 32. Qg5+ Kf8 33. Qxf6+ Kg8 34. e7 {The pawn is about to queen. Black has only checks left.} Qc1+ 35. Kf2 Qc2+ 36. Kg3 Qd3+ 37. Kh4 Qe4+ 38. Kxh5 Qe2+ 39. Kh4 Qe4+ 40. g4 Qe1+ 41. Kh5 {The checks run out. Capablanca resigned: the pawn queens. Botvinnik later said he had calculated the whole line in advance.} 1-0`
  }]
},
{
  id: 'fischer', name: 'Bobby Fischer', life: '1943–2008', country: 'United States', title: 'World Champion 1972–1975',
  era: 'Cold War era', style: 'Crystal-clear, energetic play with total commitment to winning every game.',
  bio: [
    'Fischer became a grandmaster at 15. In 1972 in Reykjavik he defeated Boris Spassky to become the first American world champion, a match followed around the world.',
    'He refused to defend the title in 1975 under FIDE’s conditions and largely withdrew from competitive chess. His book My 60 Memorable Games is a classic.'
  ],
  games: [{
    id: 'century', title: 'The Game of the Century', white: 'Donald Byrne', black: 'Bobby Fischer', event: 'Rosenwald Memorial, New York', date: '1956-10-17', result: '0-1', winner: 'b', eco: 'D92',
    summary: 'A 13-year-old Fischer punishes one careless move with a knight offer, then a queen sacrifice, then a “windmill” of discovered checks that collects White’s pieces one by one.',
    lessons: ['Punish a lag in development immediately.', 'A queen sacrifice is fine if you get enough pieces and a winning attack.', 'The windmill: alternating discovered checks can win a lot of material.'],
    pgn: `1. Nf3 Nf6 2. c4 g6 3. Nc3 Bg7 4. d4 O-O 5. Bf4 d5 6. Qb3 dxc4 7. Qxc4 c6 8. e4 Nbd7 9. Rd1 Nb6 10. Qc5 Bg4 11. Bg5 {A natural-looking move, but White's king is still in the centre and the kingside pieces are undeveloped. 11.Be2 was needed.} Na4 {A stunning offer. If 12.Nxa4 Nxe4, Black attacks the queen and the bishop on g5 and opens the long diagonal.} 12. Qa3 {Byrne declines the knight.} (12. Nxa4 Nxe4) Nxc3 13. bxc3 Nxe4 {Black has won a pawn and the e-file is opening.} 14. Bxe7 Qb6 {Fischer ignores the attack on his rook – the f8 rook matters less than the open lines.} 15. Bc4 Nxc3 16. Bc5 Rfe8+ 17. Kf1 Be6 {The famous queen sacrifice. Black gives the queen for a decisive attack.} 18. Bxb6 {Byrne takes – and the windmill begins.} Bxc4+ 19. Kg1 Ne2+ 20. Kf1 Nxd4+ {A discovered check that picks up a pawn.} 21. Kg1 Ne2+ 22. Kf1 Nc3+ 23. Kg1 axb6 {Black has a rook, two bishops, a knight and a pawn for the queen. More importantly, every black piece is active and the white king is still trapped.} 24. Qb4 Ra4 25. Qxb6 Nxd1 26. h3 Rxa2 27. Kh2 Nxf2 28. Re1 Rxe1 29. Qd8+ Bf8 30. Nxe1 Bd5 31. Nf3 Ne4 {Black's pieces now coordinate to hunt the king.} 32. Qb8 b5 33. h4 h5 34. Ne5 Kg7 35. Kg1 Bc5+ 36. Kf1 Ng3+ 37. Ke1 Bb4+ 38. Kd1 Bb3+ 39. Kc1 Ne2+ 40. Kb1 Nc3+ 41. Kc1 Rc2# {A mate with rook, knight and two bishops. Byrne let the 13-year-old play it out on the board.} 0-1`
  }]
},
{
  id: 'karpov', name: 'Anatoly Karpov', life: 'born 1951', country: 'Soviet Union / Russia', title: 'World Champion 1975–1985; FIDE World Champion 1993–1999',
  era: 'Soviet school', style: 'A boa constrictor: small advantages squeezed slowly until the opponent runs out of moves.',
  bio: [
    'Karpov became world champion in 1975 when Fischer declined to defend the title, and then proved himself the best player of the decade with a long series of tournament wins.',
    'His five world-championship matches against Garry Kasparov between 1984 and 1990 are the greatest rivalry in chess history.'
  ],
  games: [{
    id: 'unzicker', title: 'The positional squeeze', white: 'Anatoly Karpov', black: 'Wolfgang Unzicker', event: 'Chess Olympiad, Nice', date: '1974', result: '1-0', winner: 'w', eco: 'C98',
    summary: 'A model of space and restriction. Karpov closes the centre, gains the queenside, shuts a black knight out of play, opens a second front on the kingside and wins with material still level.',
    lessons: ['Closing the centre with d5 can leave an enemy knight with no squares.', 'Control the only open file and stop the opponent from trading on it.', 'When the opponent is tied down on one wing, open a second front on the other.'],
    pgn: `1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O 9. h3 Na5 10. Bc2 c5 11. d4 Qc7 12. Nbd2 {The Chigorin Variation of the Closed Ruy Lopez.} Nc6 13. d5 {Karpov closes the centre and gains space. The knight on c6 must retreat to a poor square.} Nd8 14. a4 Rb8 15. axb5 axb5 16. b4 {Gains more space and fixes Black's queenside pawns.} Nb7 {The knight on b7 has almost no future: a5, c5 and d6 are all covered.} 17. Nf1 Bd7 18. Be3 Ra8 19. Qd2 Rfc8 20. Bd3 g6 21. Ng3 Bf8 22. Ra2 c4 23. Bb1 Qd8 24. Ba7 {A clever square: the bishop blocks the a-file, so Black can never trade rooks there, while White keeps control of it.} Ne8 25. Bc2 Nc7 26. Rea1 {Both white rooks own the a-file.} Qe7 27. Bb1 Be8 28. Ne2 Nd8 29. Nh2 {With Black tied down on the queenside, Karpov prepares f4 to open a second front.} Bg7 30. f4 f6 31. f5 {Fixes Black's kingside pawns and creates weak light squares around the black king.} g5 32. Bc2 Bf7 33. Ng3 Nb7 34. Bd1 h6 35. Bh5 {White offers to trade Black's important light-squared bishop, the main guard of the weak squares.} Qe8 36. Qd1 Nd8 37. Ra3 Kf8 38. R1a2 Kg8 39. Ng4 Kf8 40. Ne3 Kg8 41. Bxf7+ Nxf7 42. Qh5 {The queen invades the light squares.} Nd8 43. Qg6 Kf8 44. Nh5 {Black resigned. Material is still level, but the knight on h5 joins the attack on g7, f6 and h6, and Black's queenside pieces cannot come back in time.} 1-0`
  }]
},
{
  id: 'kasparov', name: 'Garry Kasparov', life: 'born 1963', country: 'Soviet Union / Russia', title: 'World Champion 1985–2000',
  era: 'Modern era', style: 'Dynamic, deeply prepared attacking chess with enormous energy at the board.',
  bio: [
    'Kasparov became the youngest undisputed world champion at 22 by beating Karpov in 1985, and was the world’s top-rated player for about two decades.',
    'His opening preparation set new standards, and his matches with the computer Deep Blue in 1996 and 1997 brought chess to a worldwide audience.'
  ],
  games: [{
    id: 'topalov', title: 'Kasparov’s Immortal', white: 'Garry Kasparov', black: 'Veselin Topalov', event: 'Hoogovens tournament, Wijk aan Zee', date: '1999-01-20', result: '1-0', winner: 'w', eco: 'B07',
    summary: 'A rook sacrifice on d4 drags the black king from b8 to the first rank on the other side of the board. One of the deepest combinations ever played over the board.',
    lessons: ['A king in the open can be chased across the whole board.', 'Quiet moves in the middle of an attack (36.Bf1, 37.Rd7) can be the hardest to see.', 'Even the best players choose bold lines when the alternative is passive.'],
    pgn: `1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Be3 Bg7 5. Qd2 c6 6. f3 b5 7. Nge2 Nbd7 8. Bh6 {Trading off Black's best defensive bishop.} Bxh6 9. Qxh6 Bb7 10. a3 e5 11. O-O-O Qe7 12. Kb1 a6 13. Nc1 O-O-O {Black's king goes to the queenside, where it will later be hunted.} 14. Nb3 exd4 15. Rxd4 c5 16. Rd1 Nb6 17. g3 Kb8 18. Na5 {The knight eyes b7 and c6.} Ba8 19. Bh3 d5 20. Qf4+ Ka7 21. Rhe1 d4 22. Nd5 {A knight sacrifice that Black accepts with the correct knight.} Nbxd5 {22...Nfxd5? would lose to 23.exd5 Qd6 24.Qxf7+.} 23. exd5 Qd6 24. Rxd4 {The start of the famous combination. White gives a rook to open the c-file and the a1–h8 diagonal.} cxd4 {Accepting is brave. Engines show that 24...Kb6 was the safer defence.} (24... Kb6) 25. Re7+ {A second rook offer.} Kb6 {25...Qxe7 loses to 26.Qxd4+ Kb8 27.Qb6+ Bb7 28.Nc6+ Ka8 29.Qa7 mate.} (25... Qxe7 26. Qxd4+ Kb8 27. Qb6+ Bb7 28. Nc6+ Ka8 29. Qa7#) 26. Qxd4+ Kxa5 27. b4+ Ka4 28. Qc3 {The black king is caught in front of White's pawns.} Qxd5 29. Ra7 Bb7 30. Rxb7 Qc4 31. Qxf6 Kxa3 32. Qxa6+ Kxb4 33. c3+ Kxc3 34. Qa1+ Kd2 35. Qb2+ Kd1 {The black king has walked from b8 to d1.} 36. Bf1 {A quiet move in the middle of the storm: the bishop attacks the queen on c4.} Rd2 37. Rd7 {Another quiet and powerful move, deflecting the rook from defence.} Rxd7 38. Bxc4 bxc4 39. Qxh8 {White has won back the material and has a queen against rook and pawns.} Rd3 40. Qa8 c3 41. Qa4+ Ke1 42. f4 f5 43. Kc1 Rd2 44. Qa7 {Topalov resigned.} 1-0`
  }]
},
{
  id: 'anand', name: 'Viswanathan Anand', life: 'born 1969', country: 'India', title: 'World Champion 2007–2013 (FIDE champion 2000–2002)',
  era: 'Modern era', style: 'Lightning-fast intuition, deep opening preparation, and sharp tactical vision.',
  bio: [
    'Anand grew up in Chennai and became India’s first grandmaster in 1988. Known as the “Tiger of Madras”, he was famous for playing at great speed.',
    'He won the FIDE title in 2000 and the undisputed world championship in 2007, defending it against Kramnik, Topalov and Gelfand. He lost the title to Magnus Carlsen in Chennai in 2013 and inspired a whole generation of Indian players.'
  ],
  games: [{
    id: 'aronian', title: 'Anand’s Immortal', white: 'Levon Aronian', black: 'Viswanathan Anand', event: 'Tata Steel, Wijk aan Zee', date: '2013-01-15', result: '0-1', winner: 'b', eco: 'D46',
    summary: 'Against the world number three, Anand answers an attack with a counter-attack: two knights are left hanging on purpose, a rook is given up, and a final bishop move cuts White’s defence in half. Anand called it one of his best games.',
    lessons: ['Answer a flank attack with a central counter-attack.', 'Leaving pieces en prise can be stronger than defending them.', 'Interference: a piece placed between enemy pieces can break their defence.'],
    pgn: `1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. e3 Nbd7 6. Bd3 dxc4 7. Bxc4 b5 8. Bd3 Bd6 {The Meran Semi-Slav.} 9. O-O O-O 10. Qc2 Bb7 11. a3 Rc8 12. Ng5 {Aggressive: White aims at h7.} c5 {Black strikes in the centre instead of defending the kingside.} 13. Nxh7 {White wins a pawn and threatens to win the exchange.} Ng4 {A brilliant reply. The knight eyes h2 and e3 and ignores the threats.} 14. f4 {White blocks the d6 bishop's diagonal towards h2.} cxd4 15. exd4 Bc5 {Another piece left hanging: the bishop eyes d4 and the white king on g1.} 16. Be2 Nde5 {A third piece is offered. Every black piece joins the attack.} 17. Bxg4 Bxd4+ 18. Kh1 Nxg4 19. Nxf8 {White has won a rook but his king is about to be overrun.} f5 {Black calmly blocks the b1–h7 diagonal, so the white queen cannot help, and gets ready to win the trapped knight.} 20. Ng6 Qf6 21. h3 Qxg6 22. Qe2 Qh5 23. Qd3 Be3 {The final blow. The bishop blocks the white queen's defence along the third rank, and nothing can stop ...Qxh3+ and mate. Aronian resigned.} 0-1`
  }]
},
{
  id: 'kramnik', name: 'Vladimir Kramnik', life: 'born 1975', country: 'Russia', title: 'Classical World Champion 2000–2006; undisputed World Champion 2006–2007',
  era: 'Modern era', style: 'Deep positional understanding, flawless technique, and a gift for neutralising strong opponents.',
  bio: [
    'Kramnik came from the Botvinnik school and took the classical title from Kasparov in London in 2000. His use of the Berlin Defence in that match made it a main line at the top.',
    'He defended the title against Peter Leko in 2004 and won the 2006 reunification match against Veselin Topalov, before losing to Anand in 2008.'
  ],
  games: [{
    id: 'london10', title: 'Beating Kasparov – London 2000, game 10', white: 'Vladimir Kramnik', black: 'Garry Kasparov', event: 'Classical World Championship, London (game 10)', date: '2000-10-24', result: '1-0', winner: 'w', eco: 'E54',
    summary: 'In a standard isolated-pawn position, a small slip lets Kramnik give up both bishops on f6 and e6. The black king is exposed and his pieces are cut off – Kasparov resigned after 25 moves. Kramnik won the match 8½–6½ without losing a game.',
    lessons: ['Know the typical sacrifices in isolated-pawn positions.', 'Two bishops for a knight, bishop and pawn is fine if the enemy king is opened.', 'A knight close to the king on f7 or d8 can be worth more than a rook.'],
    pgn: `1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. e3 O-O 5. Bd3 d5 6. Nf3 c5 7. O-O cxd4 8. exd4 dxc4 9. Bxc4 b6 {White has an isolated d-pawn: more space and activity in return for a long-term weakness.} 10. Bg5 Bb7 11. Re1 Nbd7 12. Rc1 Rc8 13. Qb3 {Pressure on e6 and f7.} Be7 {A natural retreat, but it gives White a tactic. Exchanging with 13...Bxc3 was safer.} 14. Bxf6 Nxf6 15. Bxe6 {The point: White breaks open the light squares around the black king.} fxe6 {Natural, but the quieter 15...Rc7 kept the balance.} 16. Qxe6+ Kh8 17. Qxe7 {After the exchanges White is a pawn up and the black king is short of defenders.} Bxf3 18. gxf3 Qxd4 {Black wins back the pawn, but the white pieces become very active.} 19. Nb5 {The knight heads for d6 and f7.} Qxb2 {Greedy; 19...Qd2 was more careful.} 20. Rxc8 Rxc8 21. Nd6 Rb8 {21...Ra8 was a better square for the rook.} 22. Nf7+ Kg8 23. Qe6 {Threatens a discovered check from the knight.} Rf8 {The decisive mistake. 23...h5, giving the king an escape square, was needed.} 24. Nd8+ Kh8 25. Qe7 {Kasparov resigned. White threatens 26.Qxf8+ Ng8 27.Nf7 mate, and the knight on f6 is hanging as well.} 1-0`
  }]
},
{
  id: 'carlsen', name: 'Magnus Carlsen', life: 'born 1990', country: 'Norway', title: 'World Champion 2013–2023',
  era: 'Modern era', style: 'Universal: he plays any position, avoids theory, and grinds out wins from equal endgames.',
  bio: [
    'Carlsen became a grandmaster at 13 and reached number one in the world in 2010. He won the title from Anand in Chennai in 2013 and defended it four times.',
    'He set the highest rating in history and is known for winning long, “equal” endgames where others would agree a draw. He chose not to defend the classical title in 2023.'
  ],
  games: [{
    id: 'chennai5', title: 'First blood in Chennai – World Championship 2013, game 5', white: 'Magnus Carlsen', black: 'Viswanathan Anand', event: 'World Championship, Chennai (game 5)', date: '2013-11-15', result: '1-0', winner: 'w', eco: 'D31',
    summary: 'After four draws Carlsen takes the lead in a typical squeeze: an early queen trade, a long, balanced endgame, and constant small questions until Anand makes the first real slip at move 45.',
    lessons: ['Keep playing in balanced endgames – the pressure itself creates mistakes.', 'In rook endgames, an outside passed pawn is a major asset.', 'A careless check can lose a pawn.'],
    pgn: `1. c4 e6 2. d4 d5 3. Nc3 c6 4. e4 {A sharp gambit line against the Semi-Slav set-up.} dxe4 5. Nxe4 Bb4+ 6. Nc3 c5 7. a3 Ba5 8. Nf3 Nf6 9. Be3 Nc6 10. Qd3 cxd4 11. Nxd4 Ng4 12. O-O-O Nxe3 13. fxe3 Bc7 14. Nxc6 bxc6 15. Qxd8+ {Carlsen is happy to trade queens and play a long endgame.} Bxd8 16. Be2 Ke7 17. Bf3 Bd7 18. Ne4 Bb6 19. c5 f5 20. cxb6 fxe4 21. b7 Rab8 22. Bxe4 Rxb7 {Material is level and the position is objectively equal. Now the squeeze begins.} 23. Rhf1 Rb5 24. Rf4 g5 {Black gains space on the kingside and keeps the white rooks out.} 25. Rf3 h5 26. Rdf1 Be8 27. Bc2 Rc5 28. Rf6 {The rook attacks the weak pawns on c6 and e6.} h4 29. e4 a5 30. Kd2 {The king heads for the queenside, where Black's pawns are weakest.} Rb5 31. b3 Bh5 32. Kc3 Rc5+ 33. Kb2 Rd8 34. R1f2 Rd4 35. Rh6 Bd1 36. Bb1 Rb5 37. Kc3 c5 38. Rb2 e5 {Black activates and exchanges his weak e-pawn.} 39. Rg6 a4 {Anand defends actively and keeps the balance.} 40. Rxg5 Rxb3+ 41. Rxb3 Bxb3 42. Rxe5+ Kd6 43. Rh5 Rd1 44. e5+ Kd5 45. Bh7 Rc1+ {The first real mistake. The check only drives the white king where it wants to go and loses the a-pawn. 45...Re1 was correct.} 46. Kb2 Rg1 47. Bg8+ Kc6 48. Rh6+ Kd7 {48...Kc7 was slightly more accurate, keeping the king nearer the a-pawn.} 49. Bxb3 axb3 50. Kxb3 {White has an outside passed a-pawn and an active king.} Rxg2 51. Rxh4 Ke6 {Too slow. Black needed 51...Re2 to stop the e-pawn and keep the rook active; now the a-pawn runs.} 52. a4 {The outside passed pawn decides: Black's king cannot cover both wings.} Kxe5 53. a5 Kd6 54. Rh7 Kd5 55. a6 c4+ 56. Kc3 Ra2 57. a7 Kc5 58. h4 {Anand resigned: White has two passed pawns and Black's king is too far from the a-pawn.} 1-0`
  }]
}
];
