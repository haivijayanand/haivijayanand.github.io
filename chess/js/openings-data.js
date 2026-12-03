/*
TOOL: Chess Studio – openings repertoire data
FAMILY: chess
VERSION: 1.0.0
DATE: 2026-12-03
CHAT: Chess section for GitHub – board, analyser, play vs computer
CHANGES: Initial – 18 openings in 5 groups; each with summary, key ideas, plans, a famous game, and 2–3 annotated lines (traps marked); every line checked with chess.js and Stockfish
*/
// side: the side you play when you drill the opening ('w' or 'b').
// Each line is PGN movetext; {comments} are the notes shown move by move.
// trap: true → the line contains a deliberate mistake by the opponent; you drill the punishing side.

export const GROUPS = [
  ['w-e4', 'With White: 1.e4'],
  ['w-d4', 'With White: 1.d4 and 1.c4'],
  ['b-e4', 'With Black against 1.e4'],
  ['b-d4', 'With Black against 1.d4'],
  ['gambit', 'Gambits worth knowing']
];

export const OPENINGS = [
/* ======================= WHITE 1.e4 ======================= */
{
  id: 'italian', group: 'w-e4', side: 'w', name: 'Italian Game (Giuoco Piano)', eco: 'C50–C54',
  summary: 'The bishop goes to c4 to aim at f7, the weakest point in Black’s camp. Modern players build slowly with c3 and d3, keep the tension, and only later break with d4 or attack on the kingside.',
  ideas: [
    'Bc4 eyes f7; the knight on f3 attacks e5 and supports a later d4.',
    'c3 prepares d4 and gives the bishop a retreat to b3 and c2.',
    'In the slow line the knight travels b1–d2–f1–g3 towards the kingside.',
    'Black copies the set-up: …Bc5, …d6, …a6 so the bishop can drop back to a7.'
  ],
  plans: 'White: Nbd2–f1–g3, then d4 or a kingside push with h3 and g4. Black: …a6 and …Ba7 to keep the bishop, …Be6 to trade White’s strong bishop, and …d5 when it is safe.',
  famous: 'The opening of the 16th-century Italian masters, and in its slow d3 form a main weapon at world-championship level today.',
  lines: [
    { name: 'Slow plan: c3 and d3 (Giuoco Pianissimo)', pgn: `1. e4 {Takes the centre and opens lines for the queen and the king's bishop.} e5 2. Nf3 {Develops with a threat: the pawn on e5 is attacked.} Nc6 3. Bc4 {The Italian bishop: it points straight at f7.} Bc5 {Black mirrors the idea and aims at f2.} 4. c3 {Prepares d4 and gives the bishop the b3 square.} Nf6 {Attacks e4, so White must defend it.} 5. d3 {The quiet choice: e4 is defended and the pawn chain is solid.} d6 6. O-O O-O 7. Re1 {The rook supports e4 and prepares Nbd2–f1.} a6 {Makes room for …Ba7, so the bishop cannot be chased by d4 or b4.} 8. Bb3 {Steps away from a future …b5 or …d5.} Ba7 9. h3 {Stops …Bg4 and …Ng4.} h6 {Black does the same against Bg5.} 10. Nbd2 Re8 11. Nf1 {The famous manoeuvre: the knight heads for g3.} Be6 {Offers to trade off White's best piece, the bishop on b3.} 12. Ng3 {Both sides are fully developed; the fight is about d4 for White and …d5 for Black.}` },
    { name: 'Open centre: c3 and d4', pgn: `1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d4 {The direct way: White builds a big pawn centre at once.} exd4 {Black must take, or the pawn on e5 gets pushed back.} 6. cxd4 Bb4+ {Gains time with check.} 7. Bd2 {Blocks the check and offers a trade.} Bxd2+ 8. Nbxd2 d5 {The key counter: Black strikes at the centre before White can play e5.} 9. exd5 Nxd5 10. Qb3 {Attacks the knight on d5 and the pawn on b7.} Nce7 {Supports the d5 knight.} 11. O-O O-O 12. Rfe1 c6 {White has an isolated pawn on d4 – active pieces for White, a solid target for Black.}` },
    { name: 'Trap: greedy 4.Nxe5? against 3…Nd4', trap: true, side: 'b', pgn: `1. e4 e5 2. Nf3 Nc6 3. Bc4 Nd4 {A dubious but tricky move. It leaves e5 hanging on purpose.} 4. Nxe5 {Greedy. The calm 4.Nxd4 or 4.c3 is better.} Qg5 {Attacks both the knight on e5 and the pawn on g2.} 5. Nxf7 {White goes for the rook in the corner.} Qxg2 6. Rf1 Qxe4+ {Now everything comes in with check.} 7. Be2 Nf3# {A smothered-style mate: the king has no squares and nothing can take the knight. Lesson – do not grab pawns when the opponent's queen is coming.}` }
  ]
},
{
  id: 'ruy', group: 'w-e4', side: 'w', name: 'Ruy Lopez (Spanish Game)', eco: 'C60–C99',
  summary: 'The most deeply studied opening of all. The bishop on b5 attacks the knight that defends e5, building slow pressure that can last into the endgame.',
  ideas: [
    'Bb5 hits the defender of e5; the threat becomes real once d4 is played.',
    'After …a6 White usually keeps the bishop with Ba4 and Bb3, aiming at f7.',
    'c3 and d4 build a broad centre; h3 stops …Bg4.',
    'Black gains space on the queenside with …b5, …Na5 and …c5.'
  ],
  plans: 'White: c3, h3, d4, then Nbd2–f1–g3 and a kingside build-up. Black: queenside space, pressure on d4 and a timely …d5 or …f5.',
  famous: 'Played in dozens of world-championship games; Fischer said it was White’s best answer to 1…e5.',
  lines: [
    { name: 'Closed Ruy Lopez – Chigorin Variation', pgn: `1. e4 e5 2. Nf3 Nc6 3. Bb5 {Pressure on the defender of e5.} a6 {The Morphy Defence: asks the bishop what it wants.} 4. Ba4 {Keeps the bishop and its pin.} Nf6 5. O-O {White can castle because e4 is taboo for now: …Nxe4 runs into Re1 and d4.} Be7 6. Re1 {Now e4 is truly protected and Bxc6 followed by Nxe5 is a real threat.} b5 7. Bb3 d6 {Black secures e5.} 8. c3 {Prepares d4 and keeps a home for the bishop on c2.} O-O 9. h3 {Stops …Bg4 so that d4 can be supported by the knight.} Na5 {Hunts the bishop.} 10. Bc2 c5 {Gains space and presses on d4.} 11. d4 Qc7 {The classical Chigorin set-up.} 12. Nbd2 {The knight heads for f1 and g3; a long strategic fight lies ahead.}` },
    { name: 'Exchange Variation', pgn: `1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Bxc6 {White gives up the bishop to damage Black's pawns.} dxc6 {Taking towards the centre frees the c8 bishop and opens the d-file.} 5. O-O {Now Nxe5 is a real threat.} f6 {Protects e5 solidly.} 6. d4 exd4 7. Nxd4 c5 {Gains space and drives the knight away.} 8. Nb3 Qxd1 9. Rxd1 {White has a healthy 4-against-3 kingside majority – in the endgame that can make a passed pawn. Black has the two bishops.}` },
    { name: 'Trap: Noah’s Ark – 8.Qxd4?', trap: true, side: 'b', pgn: `1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 d6 5. d4 b5 6. Bb3 Nxd4 7. Nxd4 exd4 8. Qxd4 {A natural recapture, but a mistake. 8.c3 or 8.Bd5 was better.} c5 {Gains time on the queen.} 9. Qd5 Be6 10. Qc6+ Bd7 11. Qd5 c4 {The bishop on b3 is trapped by the pawn chain – the “ark” closes. Black wins a piece.}` }
  ]
},
{
  id: 'scotch', group: 'w-e4', side: 'w', name: 'Scotch Game', eco: 'C44–C45',
  summary: 'White opens the centre at once with 3.d4. The plans are clear and the pieces get free play – a good choice if you dislike long manoeuvring.',
  ideas: [
    '3.d4 swaps the e5 pawn and gives White more space in the centre.',
    'The knight on d4 is strong but can become a target for …Bc5 and …Qf6.',
    'In the Mieses line the e5 pawn cramps Black, but White must watch e5 and the c4 pawn.'
  ],
  plans: 'White: quick development, pressure on the e-file and kingside space. Black: hit the d4 knight early, then break with …d6 or …f6.',
  famous: 'Revived in the 1990s by Garry Kasparov, who used it against Karpov and other top players.',
  lines: [
    { name: 'Mieses Variation 4…Nf6', pgn: `1. e4 e5 2. Nf3 Nc6 3. d4 {Opens the centre at once.} exd4 4. Nxd4 Nf6 {Attacks e4.} 5. Nxc6 {First the swap…} bxc6 6. e5 {…then the push, driving the knight away.} Qe7 {Pins the e5 pawn against the white king.} 7. Qe2 {Breaks the pin.} Nd5 8. c4 {Kicks the knight again.} Ba6 {Pins the c4 pawn to the queen.} 9. b3 g6 {Black's bishop will press on e5 from g7.} 10. f4 {White holds the e5 pawn; the position is double-edged with chances for both sides.}` },
    { name: 'Classical 4…Bc5', pgn: `1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Bc5 {Develops with an attack on the knight.} 5. Nxc6 {Removes the attacked knight with gain of time.} Qf6 {Threatens mate on f2 and attacks c6.} 6. Qf3 {Defends f2 and offers a queen swap.} bxc6 7. Bd3 d6 8. O-O Ne7 {Both sides develop; White has the healthier pawns, Black the bishop pair pressure.}` }
  ]
},

/* ======================= WHITE 1.d4 / 1.c4 ======================= */
{
  id: 'qg', group: 'w-d4', side: 'w', name: 'Queen’s Gambit', eco: 'D30–D69',
  summary: 'White offers the c-pawn to lure Black’s d-pawn away from the centre. Black usually declines with …e6 and keeps a solid but slightly passive position.',
  ideas: [
    'c4 attacks d5; if Black takes, White wins back the pawn and gets the big centre with e4.',
    'Bg5 pins the f6 knight, which defends d5.',
    'In the Exchange Variation White plays the minority attack: b4–b5 against Black’s queenside pawns.'
  ],
  plans: 'White: pressure on d5 and the c-file, the minority attack, or a central e4 push. Black: free the c8 bishop and break with …c5 or …e5.',
  famous: 'Fischer–Spassky, Reykjavik 1972, game 6, began with this Tartakower line – one of Fischer’s most admired wins.',
  lines: [
    { name: 'Declined – Tartakower Variation', pgn: `1. d4 d5 2. c4 {The gambit: White offers a wing pawn for the centre.} e6 {Declining: Black supports d5 with a pawn.} 3. Nc3 Nf6 4. Bg5 {Pins the knight that guards d5.} Be7 {Breaks the pin.} 5. e3 O-O 6. Nf3 h6 7. Bh4 b6 {Tartakower's idea: the light-squared bishop will come out to b7.} 8. cxd5 Nxd5 9. Bxe7 Qxe7 10. Nxd5 exd5 11. Rc1 Be6 {Black has hanging pawns ahead – a central target for White.} 12. Qa4 c5 13. Qa3 {Pressure on c5 and pins along the a3–f8 diagonal.} Rc8 14. Bb5 {White keeps the initiative – the position of Fischer–Spassky 1972, game 6.}` },
    { name: 'Exchange Variation – minority attack', pgn: `1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 {White fixes the pawn structure at once.} exd5 5. Bg5 c6 6. e3 Be7 7. Bd3 O-O 8. Qc2 {Aims at h7 and stops …Bf5.} Nbd7 9. Nf3 Re8 10. O-O Nf8 {The knight protects h7 and may go to g6 or e6.} 11. Rab1 {The rook prepares b4–b5 – the minority attack: two pawns attack three to leave Black a weak pawn on c6 or d5.}` }
  ]
},
{
  id: 'london', group: 'w-d4', side: 'w', name: 'London System', eco: 'D02, A46',
  summary: 'A “system” rather than an opening: White sets up d4, Bf4, e3, Nf3, c3 and Nbd2 against almost anything. Little theory, solid structure, and a ready-made kingside plan.',
  ideas: [
    'The bishop goes to f4 before e3, so it is not shut in.',
    'The pawn triangle c3–d4–e3 is hard to attack.',
    'Ne5 with f4 builds a kingside attack; Bd3 and Qf3 or Qh5 join in.',
    'Watch out for …Qb6 hitting b2, and for …Nh5 hunting the bishop.'
  ],
  plans: 'White: the same set-up every game, then Ne5, f4 and a kingside attack, or a central e4 break. Black: …c5 with …Qb6 pressure, or a quick …Nh5 to win the bishop pair.',
  famous: 'Once seen as harmless, it became popular at the top after Magnus Carlsen and others used it in the 2010s.',
  lines: [
    { name: 'Against …d5, …e6 and …c5', pgn: `1. d4 d5 2. Bf4 {The bishop comes out first, before e3 locks it in.} Nf6 3. e3 e6 4. Nf3 c5 {Black challenges the centre at once.} 5. c3 {The London triangle: d4 is now very solid.} Nc6 6. Nbd2 Bd6 {Offers to trade White's good bishop.} 7. Bg3 {Keeps the bishop; if …Bxg3 then hxg3 opens the h-file for a rook.} O-O 8. Bd3 b6 9. Ne5 {The outpost knight, supported by d4.} Bb7 10. f4 {White builds a Stonewall-style attack on the kingside.}` },
    { name: 'Against a King’s Indian set-up', pgn: `1. d4 Nf6 2. Bf4 g6 3. e3 Bg7 4. Nf3 O-O 5. Be2 d6 6. h3 {A small escape square for the bishop, so …Nh5 can be met by Bh2.} c5 7. c3 Nc6 8. O-O {White is safe and solid; the plan is Nbd2, a4 and a central e4 at the right moment.}` }
  ]
},
{
  id: 'english', group: 'w-d4', side: 'w', name: 'English Opening', eco: 'A10–A39',
  summary: 'White starts with 1.c4 and controls d5 from the wing. Often it becomes a Sicilian with an extra move for White. Flexible and positional.',
  ideas: [
    'c4 controls d5 without committing the centre pawns.',
    'The fianchetto bishop on g2 rakes the long diagonal towards b7 and a8.',
    'Against 1…e5 White plays a reversed Sicilian with an extra tempo.',
    'The b2–b4 queenside expansion is a common follow-up.'
  ],
  plans: 'White: fianchetto, control d5, expand on the queenside with a3, b4. Black: build a centre with …e5 and …d5, or copy the set-up.',
  famous: 'Named after Howard Staunton’s use of it in 1843; Botvinnik and Kramnik played it at the highest level.',
  lines: [
    { name: 'Reversed Sicilian: 1…e5', pgn: `1. c4 {Controls d5 from the side.} e5 2. Nc3 Nf6 3. Nf3 Nc6 4. g3 {The fianchetto: the bishop will rule the long diagonal.} d5 {Black takes the centre.} 5. cxd5 Nxd5 6. Bg2 Nb6 {The knight retreats from the bishop's pressure.} 7. O-O Be7 8. d3 O-O 9. a3 {A reversed Dragon Sicilian with an extra move; White prepares b4 to gain space on the queenside.}` },
    { name: 'Symmetrical Variation', pgn: `1. c4 c5 {Black copies.} 2. Nc3 Nc6 3. g3 g6 4. Bg2 Bg7 5. Nf3 e6 {Black aims for …Nge7 and …d5.} 6. O-O Nge7 7. d3 O-O 8. Bd2 d5 {A balanced, strategic fight; both sides look for a queenside break.}` }
  ]
},

/* ======================= BLACK vs 1.e4 ======================= */
{
  id: 'petroff', group: 'b-e4', side: 'b', name: 'Petroff Defence (Russian Game)', eco: 'C42–C43',
  summary: 'Black answers 2.Nf3 with a counter-attack on e4. Very solid and symmetrical – a favourite when a draw with Black is a good result.',
  ideas: [
    'After 3.Nxe5 Black must play 3…d6 first; 3…Nxe4? loses to 4.Qe2.',
    'Black’s knight on e4 is active but needs support with …d5.',
    'Symmetrical pawns mean few weaknesses for either side.'
  ],
  plans: 'Black: develop, keep the e4 knight or trade it at the right time, and aim for an equal middlegame. White: c4 to undermine d5 and play against the knight.',
  famous: 'A lifelong weapon of Karpov and later of Kramnik, Caruana and other elite players.',
  lines: [
    { name: 'Classical main line', pgn: `1. e4 e5 2. Nf3 Nf6 {Counter-attack instead of defending e5.} 3. Nxe5 d6 {First kick the knight – never take back on e4 at once.} 4. Nf3 Nxe4 {Now the pawn can be taken safely.} 5. d4 d5 {Supports the knight on e4.} 6. Bd3 Nc6 7. O-O Be7 8. c4 {White attacks the base of the knight.} Nb4 {Hits the d3 bishop.} 9. Be2 O-O 10. Nc3 Bf5 {Supports the e4 knight with the bishop.} 11. a3 Nxc3 12. bxc3 Nc6 {Black is solid and comfortable; White has the bishop pair but the doubled c-pawns.}` },
    { name: 'Trap: why 3…Nxe4? is wrong', trap: true, side: 'w', pgn: `1. e4 e5 2. Nf3 Nf6 3. Nxe5 Nxe4 {The natural copy-cat move – a mistake.} 4. Qe2 {Pins the knight on e4 to the king along the e-file.} Nf6 {The knight runs away – but now the e-file is open.} 5. Nc6+ {Discovered check from the queen, and the knight attacks the black queen. White wins the queen.}` }
  ]
},
{
  id: 'berlin', group: 'b-e4', side: 'b', name: 'Berlin Defence (against the Ruy Lopez)', eco: 'C65–C67',
  summary: 'Black’s most solid reply to 3.Bb5. The famous “Berlin Wall” endgame comes early: queens are traded, Black loses castling rights, but has the bishop pair and no weaknesses.',
  ideas: [
    '3…Nf6 counter-attacks e4 instead of defending e5 with …a6.',
    'After 4.O-O Black can take on e4; the knight comes back to d6 and f5.',
    'In the endgame the black king is safe on e8 or c8, and the two bishops compensate for the doubled c-pawns.'
  ],
  plans: 'Black: …h5 or …h6, …Be7, king to e8 or c8, and use the bishops. White: kingside majority, a3–b4 or Rd1, and squeeze.',
  famous: 'Vladimir Kramnik used it to neutralise Garry Kasparov in the 2000 world-championship match in London; it has been a top-level fixture ever since.',
  lines: [
    { name: 'Berlin Wall endgame', pgn: `1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 {The Berlin: counter-attack on e4.} 4. O-O Nxe4 {Black takes the pawn; White wins it back.} 5. d4 Nd6 6. Bxc6 dxc6 7. dxe5 Nf5 {The knight finds a good square.} 8. Qxd8+ Kxd8 {The Berlin Wall: no queens, the black king stays in the centre.} 9. Nc3 Ke8 {The king tucks away on the kingside.} 10. h3 h5 {Black stops g4 and keeps the knight on f5. A long, patient endgame begins.}` },
    { name: 'Avoiding the endgame: 5.Re1', pgn: `1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. Re1 {White keeps queens on.} Nd6 6. Nxe5 Be7 7. Bf1 Nxe5 8. Rxe5 O-O 9. d4 Bf6 10. Re1 Re8 11. c3 Rxe1 12. Qxe1 Ne8 {The knight reroutes; Black is close to full equality.}` }
  ]
},
{
  id: 'najdorf', group: 'b-e4', side: 'b', name: 'Sicilian Defence – Najdorf', eco: 'B90–B99',
  summary: 'The sharpest and most popular answer to 1.e4. Black accepts a space disadvantage for an extra central pawn and counter-play on the c-file and queenside.',
  ideas: [
    '1…c5 fights for d4 from the side; after cxd4 Black has two centre pawns to White’s one.',
    '5…a6 controls b5, prepares …b5, and keeps options open: …e5 or …e6.',
    'Opposite-side castling races are common: both sides storm the other king.'
  ],
  plans: 'Black: …b5–b4, pressure on c-file and e4, and …d5 when possible. White: f3/g4 or f4 attack, Nd5 outposts, and play against d6.',
  famous: 'Bobby Fischer and Garry Kasparov both made it their main weapon with Black.',
  lines: [
    { name: 'English Attack: 6.Be3 e5', pgn: `1. e4 c5 {The Sicilian: an unbalanced fight from move one.} 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 {The Najdorf move.} 6. Be3 e5 {Kicks the knight and claims d4; d5 becomes a key square.} 7. Nb3 Be6 {Watches d5.} 8. f3 Be7 9. Qd2 O-O 10. O-O-O {Opposite-side castling – a race begins.} Nbd7 11. g4 b5 {Black attacks on the queenside as fast as White on the kingside.} 12. g5 b4 {Every tempo counts: kicking the knight opens lines towards the white king.}` },
    { name: 'Classical 6.Bg5', pgn: `1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. Bg5 {Pins the knight; White wants f4 and e5.} e6 7. f4 Be7 8. Qf3 Qc7 9. O-O-O Nbd7 {Covers e5.} 10. g4 b5 {A classic race: White pushes g5, Black answers with …b4 and …Bb7.}` }
  ]
},
{
  id: 'french', group: 'b-e4', side: 'b', name: 'French Defence', eco: 'C00–C19',
  summary: 'Black builds a strong pawn chain with …e6 and …d5, then attacks its base. Solid and strategic; the price is the “bad” bishop on c8.',
  ideas: [
    'The e6–d5 chain blocks the centre; Black attacks d4 with …c5 and later e5 with …f6.',
    'The c8 bishop is shut in – Black often trades it with …Bd7–b5 or …b6 and …Ba6.',
    'In the Winawer, …Bb4 and …Bxc3 double White’s pawns.'
  ],
  plans: 'Black: …c5, …Nc6, …Qb6 against d4; …f6 against e5; queenside play. White: space, a kingside attack, and play against the bad bishop.',
  famous: 'Botvinnik played the Winawer in his world-championship matches; it remains a fighting choice at every level.',
  lines: [
    { name: 'Advance Variation', pgn: `1. e4 e6 2. d4 d5 {The French centre.} 3. e5 {White grabs space.} c5 {Strike at the base of the chain at once.} 4. c3 Nc6 5. Nf3 Qb6 {Everything presses on d4.} 6. a3 {Prepares b4 to gain space.} c4 {Locks the queenside and stops b4 from coming with tempo.} 7. Nbd2 Na5 {The knight eyes b3.} 8. Rb1 Bd7 9. Be2 {A closed position; Black has queenside space, White kingside space.}` },
    { name: 'Winawer Variation', pgn: `1. e4 e6 2. d4 d5 3. Nc3 Bb4 {Pins the knight that defends e4.} 4. e5 c5 5. a3 Bxc3+ {Black gives the bishop to double White's pawns.} 6. bxc3 Ne7 7. Nf3 Nbc6 8. a4 Qa5 {Pressure on c3.} 9. Qd2 Bd7 10. Be2 {White has the bishop pair and space; Black has the better pawn structure.}` }
  ]
},
{
  id: 'caro', group: 'b-e4', side: 'b', name: 'Caro-Kann Defence', eco: 'B12–B19',
  summary: 'Like the French, Black fights for d5, but plays …c6 first so the light-squared bishop can come out. Very solid, with good endgames.',
  ideas: [
    '…c6 supports …d5 without blocking the c8 bishop.',
    'In the Classical line the bishop comes to f5 and g6, and Black castles queenside or stays flexible.',
    'Against the Advance, …Bf5, …e6 and …c5 give a French structure with a good bishop.'
  ],
  plans: 'Black: develop smoothly, trade pieces, use the healthy pawn structure. White: space and the h4–h5 push, or quick development and an attack.',
  famous: 'Karpov relied on it for decades; Anand and Carlsen have used it too.',
  lines: [
    { name: 'Classical 4…Bf5', pgn: `1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Bf5 {The bishop comes out before …e6.} 5. Ng3 Bg6 6. h4 {White uses the bishop to gain space.} h6 {Keeps a retreat for the bishop.} 7. Nf3 Nd7 {Stops Ne5.} 8. h5 Bh7 9. Bd3 Bxd3 10. Qxd3 e6 11. Bd2 Ngf6 12. O-O-O Be7 {Black is solid; White has more space.}` },
    { name: 'Advance Variation', pgn: `1. e4 c6 2. d4 d5 3. e5 Bf5 {The bishop gets out before …e6 closes it in.} 4. Nf3 e6 5. Be2 c5 {Black attacks the chain.} 6. Be3 Nd7 7. O-O Ne7 {The knight can go to c6 or f5.} 8. c4 {White opens the position while ahead in development.}` },
    { name: 'Trap: 5…Ngf6?? 6.Nd6#', trap: true, side: 'w', pgn: `1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Nd7 5. Qe2 {Sets a trap on d6.} Ngf6 {A natural move – and a blunder.} 6. Nd6# {Smothered mate: the e7 pawn is pinned by the queen and the king has no squares.}` }
  ]
},

/* ======================= BLACK vs 1.d4 ======================= */
{
  id: 'qgd', group: 'b-d4', side: 'b', name: 'Queen’s Gambit Declined', eco: 'D30–D69',
  summary: 'The classical answer to the Queen’s Gambit: …e6 holds d5 with a pawn. Solid, reliable, and rich in instructive middlegames.',
  ideas: [
    '…e6 keeps d5 but locks in the c8 bishop for now.',
    'Lasker’s …Ne4 trades pieces to free Black’s position.',
    'Later breaks with …c5 or …e5 free the game.',
    'Beware the Elephant Trap: a pin on the d-file is not what it seems.'
  ],
  plans: 'Black: trade a pair of minor pieces, then …c5 or …e5. White: minority attack, pressure on d5, or central e4.',
  famous: 'The main defence of the classical era – Lasker, Capablanca and Alekhine all played it in title matches.',
  lines: [
    { name: 'Lasker Defence 7…Ne4', pgn: `1. d4 d5 2. c4 e6 {Declines the gambit.} 3. Nc3 Nf6 4. Bg5 Be7 5. e3 O-O 6. Nf3 h6 7. Bh4 Ne4 {Lasker's idea: trade pieces to free the position.} 8. Bxe7 Qxe7 9. cxd5 Nxc3 10. bxc3 exd5 11. Qb3 Rd8 12. c4 dxc4 13. Bxc4 Nc6 {Black is fully developed and safe – a sound equal position.}` },
    { name: 'Trap: the Elephant Trap', trap: true, side: 'b', pgn: `1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 Nbd7 {Looks as if it leaves d5 weak.} 5. cxd5 exd5 6. Nxd5 {White thinks the f6 knight is pinned.} Nxd5 {It is not a real pin!} 7. Bxd8 Bb4+ {A check that wins the queen back.} 8. Qd2 Bxd2+ 9. Kxd2 Kxd8 {Black is a piece up.}` }
  ]
},
{
  id: 'slav', group: 'b-d4', side: 'b', name: 'Slav Defence', eco: 'D10–D19',
  summary: 'Black supports d5 with …c6, keeping the diagonal open for the c8 bishop. A solid defence with clear plans.',
  ideas: [
    '…c6 holds d5 and the bishop can come to f5 or g4.',
    'After …dxc4 Black may try to keep the pawn with …b5; White stops this with a4.',
    'The structure e6–c6 is very hard to break down.'
  ],
  plans: 'Black: develop the bishop outside the chain, then …e6, …Nbd7, …Bb4 and the …e5 or …c5 break. White: e4 to gain the centre, or play on the queenside.',
  famous: 'A regular choice in world-championship matches from Euwe–Alekhine in the 1930s to Kramnik and Anand.',
  lines: [
    { name: 'Main line 4…dxc4 5.a4 Bf5', pgn: `1. d4 d5 2. c4 c6 {The Slav.} 3. Nf3 Nf6 4. Nc3 dxc4 {Black takes the pawn and threatens to keep it with …b5.} 5. a4 {Stops …b5.} Bf5 {The bishop comes out before …e6.} 6. e3 e6 7. Bxc4 Bb4 {Pins the knight and controls e4.} 8. O-O O-O 9. Qe2 Nbd7 10. e4 {White gets the centre;} Bg6 {Black keeps an eye on e4 and is very solid.}` },
    { name: 'Quiet 4.e3 Bf5', pgn: `1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. e3 Bf5 {The bishop gets out before …e6.} 5. Nc3 e6 6. Nh4 {White chases the bishop to get the bishop pair.} Bg6 7. Nxg6 hxg6 {The open h-file can help Black later.} 8. Bd3 Nbd7 9. O-O Bd6 {Solid and equal.}` }
  ]
},
{
  id: 'kid', group: 'b-d4', side: 'b', name: 'King’s Indian Defence', eco: 'E60–E99',
  summary: 'Black lets White build a big centre, then attacks it with …e5 and storms the kingside with …f5–f4–g5. A fighting, double-edged defence.',
  ideas: [
    'Fianchetto bishop on g7, castle, then …d6 and …e5.',
    'When White closes the centre with d5, Black attacks on the kingside and White on the queenside.',
    'The light-squared bishop and the g-pawn often decide the race.'
  ],
  plans: 'Black: …Ne8 or …Nd7, …f5, …f4, …g5–g4. White: c5 and a queenside break, or a kingside defence with f3.',
  famous: 'Garry Kasparov and Bobby Fischer both played it with Black; the 6…e5 7.O-O Nc6 line is the classical battlefield.',
  lines: [
    { name: 'Classical – Mar del Plata', pgn: `1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 {Black strikes the centre.} 7. O-O Nc6 8. d5 {White closes the centre.} Ne7 {The knight heads for the kingside.} 9. Ne1 {Prepares f3 and the c5 push.} Nd7 {Clears the way for …f5.} 10. Be3 f5 11. f3 f4 {Gains space and kicks the bishop.} 12. Bf2 g5 {The kingside storm begins; White races on the queenside.}` },
    { name: 'Sämisch Variation 5.f3', pgn: `1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. f3 {Supports e4 and prepares Be3, Qd2 and a kingside attack.} O-O 6. Be3 e5 7. d5 Nh5 {Prepares …f5.} 8. Qd2 f5 9. O-O-O {Opposite-side castling: a sharp race.}` }
  ]
},
{
  id: 'nimzo', group: 'b-d4', side: 'b', name: 'Nimzo-Indian Defence', eco: 'E20–E59',
  summary: 'Black pins the c3 knight to stop e4, ready to give the bishop for the knight to double White’s pawns. One of the most respected defences.',
  ideas: [
    '…Bb4 pins the knight and controls e4.',
    'Black often trades …Bxc3 to give White doubled c-pawns.',
    '…b6 and …Bb7 add more pressure on e4; …c5 and …d5 hit the centre.'
  ],
  plans: 'Black: control e4, damage White’s pawns, then play against them. White: the bishop pair and a central e4 or a kingside attack.',
  famous: 'Named after Aron Nimzowitsch; Botvinnik, Kasparov and Karpov all played it at world-championship level.',
  lines: [
    { name: 'Rubinstein 4.e3', pgn: `1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 {The Nimzo pin.} 4. e3 O-O 5. Bd3 d5 6. Nf3 c5 7. O-O Nc6 8. a3 Bxc3 {Black gives the bishop for the knight.} 9. bxc3 dxc4 10. Bxc4 Qc7 {Black aims for …e5; White has the bishop pair and the centre.}` },
    { name: 'Classical 4.Qc2', pgn: `1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. Qc2 {Recaptures with the queen to avoid doubled pawns.} O-O 5. a3 Bxc3+ 6. Qxc3 b6 7. Bg5 Bb7 {Pressure on e4 and g2.} 8. f3 h6 9. Bh4 d5 {Black strikes the centre while White is behind in development.}` }
  ]
},

/* ======================= GAMBITS ======================= */
{
  id: 'kgambit', group: 'gambit', side: 'w', name: 'King’s Gambit', eco: 'C30–C39',
  summary: 'White offers the f-pawn on move two to open the f-file and build a big centre. The romantic opening of the 19th century – risky for both sides.',
  ideas: [
    '2.f4 attacks e5 and opens the f-file for the rook.',
    'If Black takes, White plays Nf3 and d4 for the centre.',
    '…d5 is the classical counter-gambit: hit back in the centre at once.'
  ],
  plans: 'White: centre, quick development, the open f-file and attack on f7. Black: give the pawn back at the right time and use White’s loosened king.',
  famous: 'The weapon of Morphy and Anderssen; Spassky beat Fischer with it at Mar del Plata in 1960.',
  lines: [
    { name: 'Accepted – Modern Defence 3…d5', pgn: `1. e4 e5 2. f4 {The gambit.} exf4 3. Nf3 {Stops …Qh4+.} d5 {Black strikes back in the centre.} 4. exd5 Nf6 5. Bb5+ c6 6. dxc6 bxc6 7. Bc4 Nd5 {The knight takes a strong central post.} 8. O-O Bd6 {Black holds the f4 pawn for now; White has open lines.}` },
    { name: 'Declined – 2…Bc5', pgn: `1. e4 e5 2. f4 Bc5 {Declines: the bishop stops White from castling short.} 3. Nf3 d6 4. c3 Nf6 5. d4 exd4 6. cxd4 Bb4+ 7. Bd2 Bxd2+ 8. Nbxd2 {White has a big centre; Black is solid and will hit e4.}` }
  ]
},
{
  id: 'evans', group: 'gambit', side: 'w', name: 'Evans Gambit', eco: 'C51–C52',
  summary: 'An Italian Game where White gives the b-pawn to gain time for c3 and d4. Fast development and attacking chances for a pawn.',
  ideas: [
    '4.b4 lures the bishop away; c3 then comes with tempo.',
    'd4 opens the centre while Black’s pieces are still at home.',
    'Black should give back the pawn at the right moment.'
  ],
  plans: 'White: c3, d4, quick castling, pressure on f7 and the centre. Black: return the pawn with …d6 and complete development safely.',
  famous: 'Invented by Captain William Evans in the 1820s; a favourite of Morphy and Anderssen, and revived by Kasparov in the 1990s.',
  lines: [
    { name: 'Accepted – Lasker Defence', pgn: `1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. b4 {The Evans Gambit.} Bxb4 {Black accepts.} 5. c3 {Gains a tempo on the bishop and prepares d4.} Ba5 6. d4 d6 {Lasker's solid answer: give back the pawn if needed.} 7. Qb3 Qd7 {Defends f7 indirectly.} 8. dxe5 Bb6 9. Nbd2 {White has active pieces; Black is solid and soon equal.}` },
    { name: 'Declined 4…Bb6', pgn: `1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. b4 Bb6 {Declines the pawn.} 5. a4 {Threatens a5 to trap the bishop.} a6 6. Nc3 Nf6 7. Nd5 {White uses the extra queenside space.}` }
  ]
},
{
  id: 'qga', group: 'gambit', side: 'w', name: 'Queen’s Gambit Accepted', eco: 'D20–D29',
  summary: 'Black takes the c4 pawn but does not try to keep it. In return Black gets free development and play against White’s centre. Here you learn it from White’s side.',
  ideas: [
    'White wins the pawn back with e3 and Bxc4.',
    'Black hits the centre with …c5 and …e6.',
    'Trying to hold the pawn with …b5 is usually punished.'
  ],
  plans: 'White: regain the pawn, use the extra central pawn, e4 or d5 breaks. Black: …c5, …a6, …b5 and pressure on d4.',
  famous: 'An old opening that never goes out of fashion; Anand and Kramnik both used it.',
  lines: [
    { name: 'Classical main line', pgn: `1. d4 d5 2. c4 dxc4 {Accepted.} 3. Nf3 Nf6 4. e3 {Prepares Bxc4.} e6 5. Bxc4 c5 {Black strikes at d4.} 6. O-O a6 7. a4 {Stops …b5.} Nc6 8. Qe2 cxd4 9. Rd1 Be7 10. exd4 O-O 11. Nc3 {White has an isolated d-pawn and active pieces.}` },
    { name: 'Trap: holding the pawn with …b5', trap: true, side: 'w', pgn: `1. d4 d5 2. c4 dxc4 3. e3 b5 {Black tries to keep the extra pawn – a mistake.} 4. a4 c6 5. axb5 cxb5 6. Qf3 {Fork: the queen hits the rook on a8 along the long diagonal. White wins material.}` }
  ]
}
];
