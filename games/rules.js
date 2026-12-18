/* "How to play" panel for each game page */
(()=>{
const R={
'classic-dice':['5 Dice Frenzy: Classic',`
<h3>Your turn</h3><ul><li>Roll the five dice. You get up to three rolls each turn.</li><li>Tap a die to hold it, so it stays put when you roll again. Tap it again to let it go.</li><li>When you're happy, or out of rolls, tap a yellow box on the score sheet to score it. You must fill one box every turn, even with a zero.</li></ul>
<h3>The boxes</h3><ul><li><b>Ones to Sixes:</b> add up only the dice showing that number. Get 63 or more across these six for a 35 point bonus.</li><li><b>Three of a kind / Four of a kind:</b> the total of all five dice.</li><li><b>Full house</b> (three of one number and two of another): 25.</li><li><b>Small straight</b> (four in a row): 30. <b>Large straight</b> (five in a row): 40.</li><li><b>Five of a kind:</b> 50. <b>Chance:</b> the total of all five dice.</li></ul>
<h3>Extra five of a kind</h3><p>Once you've scored 50 in Five of a kind, every extra five of a kind earns a <b>100 point bonus</b>. You can also put it in its number box (five 4s in Fours) if that's open, or in any open combo at full value. For example, it counts as a Large straight for 40. If you scored 0 in Five of a kind, there's no bonus.</p>
<h3>Winning</h3><p>Fill all 13 boxes. With two players, each fills their own column and the highest total wins. In Solo, try to beat your best score.</p>`],
'colour-dice':['5 Dice Frenzy: Colour',`
<p>Played just like Classic, but every die also lands on a colour: red, green or blue. The colour changes each time that die is rolled.</p>
<h3>Your turn</h3><ul><li>Roll up to three times. Tap dice to hold them between rolls.</li><li>Then tap a yellow box to score it. You must fill one box every turn.</li></ul>
<h3>The boxes</h3><ul><li>All the Classic boxes: Ones to Sixes (with a 35 bonus for 63 or more), Three and Four of a kind, Full house 25, Small straight 30, Large straight 40, Five of a kind 50 and Chance.</li><li><b>All red, All green, All blue:</b> 35 each when all five dice are that colour. Each colour has its own box.</li><li><b>Colour full house</b> (three dice of one colour and two of another): 15.</li></ul>
<h3>Extra five of a kind</h3><p>Once you've scored 50 in Five of a kind, every extra five of a kind earns a <b>100 point bonus</b>. You can also put it in its number box if that's open, or in any open number combo at full value. If you scored 0 in Five of a kind, there's no bonus.</p>
<h3>Winning</h3><p>Fill all 17 boxes. The highest total wins.</p>`],
'dice-battle':['5 Dice Frenzy: Battle',`
<p>Both players start with 100 health. Knock your opponent down to 0 to win.</p>
<h3>Your turn</h3><ul><li>Roll the five dice up to three times, holding any you like between rolls.</li><li>Then pick one move.</li></ul>
<h3>Moves</h3><ul><li><b>Attacks</b> hit for their usual score. Three or Four of a kind hits for the dice total, Full house 25, Small straight 30, Large straight 40 and Five of a kind 50.</li><li><b>Heals</b> (Ones to Sixes) give back the total of the matching dice. You can't go over 100.</li><li><b>Chance</b> is a gamble. It might hit your opponent, heal you, or hurt you, by the dice total.</li></ul>
<h3>Resting</h3><p>After you use a move, it rests for your next 3 turns before you can use it again. Five of a kind never rests.</p>`],
'farkle':['Farkle',`
<h3>Your turn</h3><ul><li>Roll all six dice.</li><li>Tap the scoring dice you want to keep. You must keep at least one, and every die you keep has to score.</li><li>Then choose: <b>Keep and bank</b> to add this turn's points to your score, or <b>Keep and roll</b> to roll the dice that are left and try for more.</li><li>If a roll has nothing that scores, that's a <b>Farkle</b>. You lose all the points from this turn and it's the next player's go.</li><li>Score with all six dice and you have <b>hot dice</b>: roll all six again and keep building your turn.</li></ul>
<h3>What scores</h3><ul><li>Each 1: 100. Each 5: 50.</li><li>Three 1s: 1,000. Three of any other number: that number × 100 (three 4s = 400).</li><li>Four of a kind 1,000, five of a kind 2,000, six of a kind 3,000.</li><li>Straight 1 to 6: 1,500. Three pairs: 1,500. Four of a kind with a pair: 1,500. Two sets of three: 2,500.</li><li>Combos only count within one roll.</li></ul>
<h3>Winning</h3><p>The first to reach 10,000 sets the score to beat. Everyone else gets one last turn, and the highest score wins.</p>`],
'sea-battle':['Fleet Strike',`
<h3>Set up</h3><ul><li>Place your five ships on your grid: Carrier (5), Battleship (4), Cruiser (3), Submarine (3) and Destroyer (2).</li><li>Pick a ship, then tap your grid. Use <b>Rotate</b> to turn it, or <b>Place for me</b> to scatter them. Ships can't overlap.</li></ul>
<h3>Battle</h3><ul><li>Take turns firing at one square of the enemy's waters.</li><li>A hit shows red, a miss shows a splash. When every square of a ship is hit, it sinks.</li><li>With a friend, pass the device between turns. A cover screen hides your fleet while you swap.</li></ul>
<h3>Winning</h3><p>Sink all five enemy ships before they sink yours.</p>`],
'chess':['Chess',`
<h3>Your turn</h3><ul><li>White moves first. Tap one of your pieces to see where it can go, then tap a highlighted square.</li><li>Capture by moving onto an enemy piece.</li></ul>
<h3>How pieces move</h3><ul><li><b>King:</b> one square any way. <b>Queen:</b> any distance in a straight line or diagonal.</li><li><b>Rook:</b> any distance in a straight line. <b>Bishop:</b> any distance on a diagonal.</li><li><b>Knight:</b> an L shape (two squares one way, one to the side), and it can jump over pieces.</li><li><b>Pawn:</b> one square forward (two on its first move) and captures one square diagonally forward. A pawn that reaches the far side becomes a queen.</li><li>Castling and en passant are allowed.</li></ul>
<h3>Winning</h3><p>Put the enemy king in check so it can't escape: that's checkmate. If a player can't move but isn't in check, it's a draw.</p>`],
'checkers':['Checkers',`
<h3>Your turn</h3><ul><li>Red moves first. Pieces move one square diagonally forward onto a dark square.</li><li>Jump over an enemy piece diagonally to capture it, landing on the empty square behind.</li><li>If you can jump, you must. If you can keep jumping after landing, you keep going.</li></ul>
<h3>Kings</h3><p>Reach the far side and your piece is crowned a king. Kings can move and jump backwards as well as forwards.</p>
<h3>Winning</h3><p>Win by capturing all of your opponent's pieces, or by leaving them with no moves.</p>`],
'solitaire':['Solitaire',`
<h3>The aim</h3><p>Move every card onto the four piles at the top, one pile per suit, building from Ace up to King.</p>
<h3>Moving cards</h3><ul><li>In the seven columns, stack cards down in alternating colours, like a red 7 on a black 8.</li><li>You can move a run of face-up cards together. Only a King, or a run starting with a King, can go in an empty column.</li><li>Turn over face-down cards as they're uncovered.</li><li>Tap the deck to turn over new cards. Draw 1 turns one at a time, Draw 3 turns three. When the deck runs out, tap it to start again.</li></ul>
<h3>Tips</h3><p>Tap a card, then tap where it should go. Tap a card twice to send it to a top pile if it fits. When every card is face up, use Finish to complete the game.</p>`],
'go-fish':['Go Fish',`
<h3>Set up</h3><p>2 or 3 players get seven cards each, 4 players get five. The rest form the pond.</p>
<h3>Your turn</h3><ul><li>Pick a player and ask for a rank you already hold, like Kings.</li><li>If they have any, they hand them all over and you go again.</li><li>If not, they say "Go fish!" and you draw from the pond. Draw the rank you asked for and you go again.</li><li>Collect all four cards of a rank to make a <b>book</b>.</li><li>If your hand runs out, you draw a card from the pond.</li></ul>
<h3>Winning</h3><p>When all 13 books are made, the player with the most books wins.</p>`],
'minesweeper':['Minesweeper',`
<h3>The goal</h3><p>Open every square that doesn't hide a mine. If you open a mine, the game is over.</p>
<h3>How it works</h3><ul><li>Tap a square to dig it. Your first tap is always safe and usually opens a patch of the field.</li><li>A number tells you how many mines touch that square, including diagonally. A blank square has none, so its neighbours open by themselves.</li><li>Press and hold, right-click, or turn on <b>Flag mode</b> to put a flag where you think a mine is. Do it again to take the flag off.</li><li>Tap a number whose mines are all flagged to open the rest of the squares around it.</li></ul>
<h3>Sizes</h3><p>Easy is 9 by 9 with 10 mines, Medium 12 by 12 with 24, Hard 16 by 16 with 40.</p>`],
'sudoku':['Sudoku',`
<h3>The goal</h3><p>Fill the grid so every row, every column and every 3 by 3 box holds the numbers 1 to 9, each exactly once.</p>
<h3>How to play</h3><ul><li>Tap a square, then tap a number below the grid. On a keyboard you can type the number and use the arrow keys.</li><li>A wrong number turns red and adds a mistake. Change it whenever you like.</li><li>Pick <b>3 mistakes</b> or <b>Unlimited</b> at the top. With 3 mistakes, a third wrong number loses the puzzle. With Unlimited you can keep going. The counter above the grid shows how many you've made. Changing this starts a new puzzle.</li><li>Turn on <b>Pencil notes</b> to jot small reminder numbers in a square.</li><li>Each number button shows how many of that number are still to place.</li></ul>
<h3>Levels</h3><p>Easy starts with about 40 numbers given, Medium about 32 and Hard about 26. Every puzzle has exactly one answer.</p>`],
'stack-four':['Stack Four',`
<h3>The goal</h3><p>Be the first to line up four of your discs in a row: across, up and down, or on a slant.</p>
<h3>How to play</h3><ul><li>Red goes first. Tap a column to drop a disc. It falls to the lowest empty spot.</li><li>Take turns. Block your opponent when they have three in a row.</li><li>If the frame fills up with no four in a row, it's a draw.</li></ul>
<h3>The computer</h3><p>Easy sometimes misses your threats. Medium looks a few moves ahead. Hard looks much further.</p>`],
'snakes-and-ladders':['Snakes and Ladders',`
<h3>The goal</h3><p>Be the first to reach square 100.</p>
<h3>How to play</h3><ul><li>Everyone starts off the board. Tap Roll on your turn and your animal hops forward that many squares.</li><li>Land on the bottom of a ladder and you climb to the top.</li><li>Land on a snake's head and you slide down to its tail.</li><li>You don't need an exact roll: reaching or passing 100 wins.</li></ul>
<h3>Players</h3><p>2 to 4 seats, each a person or a computer. It's all luck, so there are no difficulty levels.</p>`],
'tic-tac-toe':['Tic-tac-toe',`
<h3>The goal</h3><p>Get three of your marks in a row: across, up and down, or corner to corner.</p>
<h3>How to play</h3><ul><li>Take turns tapping an empty square to put your X or O there.</li><li>The first to make a line of three wins.</li><li>If all nine squares fill up with no line, it's a draw.</li><li>Who goes first swaps each game.</li></ul>
<h3>The computer</h3><p>Easy plays mostly at random. Medium takes a win and blocks yours. Hard never loses.</p>`],
'dots-and-boxes':['Dots and Boxes',`
<h3>The goal</h3><p>Claim the most boxes.</p>
<h3>How to play</h3><ul><li>On your turn, tap a gap between two dots to draw a line.</li><li>If your line finishes the fourth side of a box, the box is yours and you must draw another line.</li><li>Try not to draw the third side of a box, because the next player can then take it.</li><li>When every box is claimed, the player with the most boxes wins.</li></ul>
<h3>Players</h3><p>2 to 4 seats, each a person or a computer. Two players use a 4 by 4 grid of boxes; three or four players use 5 by 5.</p>`],
'freecell':['FreeCell',`
<h3>The goal</h3><p>Move all 52 cards onto the four home piles, building each suit from ace up to king.</p>
<h3>How to play</h3><ul><li>Every card is dealt face up into eight columns.</li><li>In the columns, put a card on one that is one higher and the other colour (a red 7 on a black 8).</li><li>A free cell holds any one card while you work around it. Any card, or a run, can go into an empty column.</li><li>You can move a run that goes down in alternating colours, but only as many cards as your free cells and empty columns allow. The game tells you if a run is too long.</li><li>Tap a card, then tap where it should go. Tap a card twice to send it to the best spot. Cards that are safe to send home go there on their own.</li></ul>
<h3>Levels</h3><p>Easy deals the aces, twos and threes nearer the front. Medium is a normal deal. Hard gives you only 3 free cells.</p>`],
'spider':['Spider Solitaire',`
<h3>The goal</h3><p>Build eight full runs from king down to ace, each in one suit. A finished run clears off the table. Clear all eight to win.</p>
<h3>How to play</h3><ul><li>Two decks are dealt into ten columns. Only the bottom card of each column starts face up.</li><li>Put a card on any card one higher, whatever the suit.</li><li>A run in one suit, going down in order, can move together. A mixed-suit run can't.</li><li>Any card or run can go into an empty column. Face-down cards turn over when they're uncovered.</li><li>Stuck? Tap the stock to deal one new card onto every column. You can only deal when no column is empty.</li></ul>
<h3>Levels</h3><p>Easy uses one suit (spades), Medium two suits, Hard all four.</p>`],
'hearts':['Hearts',`
<h3>The goal</h3><p>Have the lowest score when someone reaches 100 points.</p>
<h3>Points</h3><ul><li>Every heart you take in a trick is 1 point. The queen of spades is 13.</li><li><b>Shooting the moon:</b> take all 13 hearts and the queen of spades in one hand, and everyone else gets 26 instead of you.</li></ul>
<h3>A hand</h3><ul><li>Everyone gets 13 cards. Pick 3 to pass: left, then right, then across, then no passing, and round again.</li><li>Whoever has the 2 of clubs leads it. Everyone must follow the suit led if they can. If not, play anything.</li><li>The highest card of the suit led wins the trick and leads next. Aces are high.</li><li>No hearts or queen of spades on the first trick, unless you have nothing else.</li><li>Hearts can't be led until a heart has been played, unless you only have hearts.</li></ul>
<h3>Players</h3><p>Always four seats. Each seat can be a person or a computer. Pass the device when the screen says so.</p>`],
'rummy':['Rummy',`
<h3>The goal</h3><p>Be first to get rid of all your cards. First to 100 points wins the game.</p>
<h3>Your turn</h3><ul><li><b>Draw:</b> take the top card of the stock or the discard pile.</li><li><b>Meld (optional):</b> tap cards to pick them, then tap <b>Meld picked cards</b>. A meld is a set of 3 or 4 of the same rank, or a run of 3 or more in a row in one suit. Aces are low.</li><li><b>Lay off (optional):</b> pick one card and tap a meld on the table to add it.</li><li><b>Discard:</b> pick one card and tap <b>Discard picked card</b>. You can't throw back the card you just took from the discard pile.</li></ul>
<h3>Scoring</h3><p>When someone empties their hand, they score the cards left in everyone else's hands: picture cards 10, aces 1, others their number. 2 players get 10 cards each; 3 or 4 players get 7.</p>`],
'cribbage':['Cribbage',`
<h3>The goal</h3><p>First to 121 points wins.</p>
<h3>A hand</h3><ul><li>Each player gets 6 cards and puts 2 in the <b>crib</b>, a bonus hand that belongs to the dealer.</li><li>A <b>starter</b> card is turned up. If it's a jack, the dealer scores 2.</li><li><b>Pegging:</b> take turns playing a card and saying the running total. It can't go over 31. If you can't play, you say "Go" and the other player carries on. The last to play scores 1 (or 2 for exactly 31), then the count starts again.</li><li>While pegging: 15 scores 2, 31 scores 2, a pair 2, three of a kind 6, four of a kind 12, and a run of 3 or more scores 1 per card.</li></ul>
<h3>Counting</h3><ul><li>The non-dealer counts first, then the dealer, then the dealer's crib. Each uses the starter card too.</li><li>Every combination adding to 15: 2. Every pair: 2. Runs: 1 per card. Four cards of one suit in your hand: 4 (5 with the starter; the crib needs all 5). The jack of the starter's suit: 1.</li><li>Picture cards count 10 and aces 1 when adding up.</li></ul>`],
'slide-puzzle':['Picture Slide',`
<h3>The goal</h3><p>Put the picture back together. Choose from three pictures above the puzzle: Matthew and Dino, Taco night, or Couch nap. Picking a new one starts a fresh puzzle.</p>
<h3>How to play</h3><ul><li>One square is empty. Tap a tile next to the gap to slide it in.</li><li>Tap a tile further along the same row or column to slide the whole line at once.</li><li>The small numbers show where each tile belongs: 1 goes top left, counting across each row. Turn them off for a harder puzzle.</li><li>Tap <b>Peek at the picture</b> to see what it should look like.</li></ul>
<h3>Sizes</h3><p>Easy is 3 by 3, Medium 4 by 4, Hard 5 by 5. Every shuffle can be solved.</p>`],
'animal-pairs':['Animal Pairs',`
<h3>The goal</h3><p>Find all the matching pairs of animals.</p>
<h3>How to play</h3><ul><li>Tap two cards to turn them over.</li><li>If they match, they stay face up. If not, they turn back over, so try to remember where they were!</li><li><b>Solo:</b> clear the board in as few tries as you can.</li><li><b>With players:</b> 2 to 4 people or computers take turns. Finding a pair gives you another go. Most pairs wins.</li></ul>
<h3>Levels</h3><p>Easy has 6 pairs, Medium 9 and Hard 12. Computers on Easy forget a lot, and on Hard they remember almost everything.</p>`],
'number-merge':['Number Merge',`
<h3>The goal</h3><p>Join tiles until you make the goal number.</p>
<h3>How to play</h3><ul><li>Swipe, press an arrow key, or tap an arrow button. Every tile slides as far as it can that way.</li><li>When two tiles with the same number bump together, they join into one tile worth double. That adds to your score.</li><li>After each move a new 2 (or sometimes a 4) appears.</li><li>Reach the goal to win. You can keep going for a bigger score. The game ends when no tile can move.</li></ul>
<h3>Levels</h3><p>Easy is a 5 by 5 board with a goal of 512. Medium is 4 by 4 with a goal of 1024. Hard is 4 by 4 with a goal of 2048, and more 4s appear.</p>`],
'word-guess':['Letter Hunt',`
<h3>The goal</h3><p>Guess the secret word in 6 tries.</p>
<h3>How to play</h3><ul><li>Type a real word and press Enter. Use the on-screen keys or your keyboard.</li><li><b>Green</b>: the right letter in the right spot. <b>Gold</b>: the letter is in the word, but somewhere else. <b>Grey</b>: the letter isn't in the word.</li><li>The keyboard keeps track of the colours for you.</li></ul>
<h3>Modes and levels</h3><p>Pick <b>Computer picks</b> to play alone, or <b>Friend picks</b>: Player 1 types a hidden word, then passes the device to Player 2. Easy words have 4 letters, Medium 5 and Hard 6.</p>`],
'dino-balloons':["Dino's Balloons",`
<h3>The goal</h3><p>Work out the hidden word before Dino loses all his balloons.</p>
<h3>How to play</h3><ul><li>Tap a letter, or type it.</li><li>If the letter is in the word, it fills in every spot where it belongs.</li><li>If it isn't, one balloon pops.</li><li>Finish the word to win. If every balloon pops, the word is shown.</li></ul>
<h3>Modes and levels</h3><p>Pick <b>Computer picks</b> to play alone, or <b>Friend picks</b>: Player 1 types any word, then passes the device to Player 2. Easy has short words and 8 balloons, Medium longer words and 7, Hard the longest words and 6.</p>`],
'tile-match':['Tile Garden',`
<h3>The goal</h3><p>Clear every tile off the board in matching pairs.</p>
<h3>How to play</h3><ul><li>Tap a tile, then tap a matching tile to take both away.</li><li>You can only take a tile that is <b>free</b>: nothing sits on top of it, and its left side or its right side is open. Blocked tiles look a little darker.</li><li><b>Hint</b> lights up a pair you can take.</li><li>Stuck? <b>Shuffle</b> mixes the tiles that are left so you can carry on. If you run out of pairs and shuffles, the game is over.</li></ul>
<h3>Levels</h3><p>Easy has 36 tiles and 3 shuffles. Medium has 72 tiles and 2 shuffles. Hard has 108 tiles and 1 shuffle. Every deal can be cleared.</p>`],
'roll-or-bust':['Roll or Bust',`
<h3>The goal</h3><p>Be the first to bank 100 points.</p>
<h3>Your turn</h3><ul><li>Roll the two dice. If neither shows a 1, their total goes onto your points for this turn.</li><li>Then choose: <b>Roll</b> again for more, or <b>Bank</b> to add your turn points to your score safely.</li><li>Roll a single <b>1</b> and you bust: you lose this turn's points and your turn ends.</li><li>Roll <b>two 1s</b> and your whole banked score drops to 0!</li></ul>
<h3>Players</h3><p>2 to 4 seats, each a person or a computer. Hard computers take more risks when they're behind.</p>`],
'liars-dice':["Liar's Dice",`
<h3>The goal</h3><p>Be the last player with dice left.</p>
<h3>A round</h3><ul><li>Everyone rolls their dice in secret. You can only see your own.</li><li>Take turns bidding on how many dice of one number are on the whole table, such as "four 5s". <b>1s are wild</b> and count as any number.</li><li>Each bid must be higher than the last: more dice, or the same number of dice with a higher face.</li><li>Instead of bidding, you can call <b>"Liar!"</b> on the last bid. All the dice are shown and counted.</li><li>If there are at least as many as the bid, the caller loses a die. If not, the bidder loses a die.</li><li>Whoever loses a die starts the next round. Lose all your dice and you're out.</li></ul>
<h3>Players</h3><p>2 to 4 seats, each a person or a computer. With more than one person, pass the device when the screen says so.</p>`],
'basra':['Basra',`
<h3>Set up</h3><p>Everyone gets four cards and four go face up on the table. When all hands are empty, four more are dealt until the deck runs out.</p>
<h3>Your turn</h3><ul><li>Play one card. It captures table cards of the same rank.</li><li>Number cards (Ace counts 1) also capture groups of number cards that add up to them, like a 9 taking a 4 and a 5.</li><li>Queens and Kings only take their own rank.</li><li>A <b>Jack</b> or the <b>seven of diamonds</b> sweeps the whole table.</li><li>If your card captures nothing, it stays on the table.</li><li>Clear the table with a normal capture and you score a <b>Basra</b>.</li></ul>
<h3>Scoring each round</h3><ul><li>Most cards: 30 (nobody gets it on a tie). Each Basra: 10.</li><li>Each Jack and Ace: 1. Two of clubs: 2. Ten of diamonds: 3.</li><li>Cards left at the end go to whoever made the last capture.</li></ul>
<h3>Winning</h3><p>The first to 101 points wins.</p>`]
};
const id=(location.pathname.match(/([^/]+)\.html$/)||[])[1];
if(!R[id])return;
const st=document.createElement('style');
st.textContent=`.howto{margin:0 0 16px;max-width:860px;background:none!important;padding:0!important;box-shadow:none!important;border:0!important}
.howto summary{display:inline-flex;align-items:center;gap:8px;cursor:pointer;list-style:none;font:800 16px Nunito,sans-serif;color:#3a2516;background:#fff6e4;padding:9px 18px;border-radius:999px;box-shadow:0 3px 0 #0003}
.howto summary::-webkit-details-marker{display:none}
.howto summary::before{content:"";width:18px;height:14px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 18 14'%3E%3Cpath d='M1 1h6a2 2 0 0 1 2 2v10a2 2 0 0 0-2-2H1zM17 1h-6a2 2 0 0 0-2 2v10a2 2 0 0 1 2-2h6z' fill='none' stroke='%233a2516' stroke-width='1.6' stroke-linejoin='round'/%3E%3C/svg%3E") center/contain no-repeat}
.howto[open] summary{background:linear-gradient(#ffd88a,#eaa94a);box-shadow:0 3px 0 #9a6420}
.howto summary:focus-visible{outline:3px solid #fff1d2;outline-offset:2px}
.howto .rb{margin-top:10px;background:#fff6e4;color:#3a2516;border-radius:18px;padding:16px 22px;box-shadow:0 6px 16px #0003;font:500 17px/1.55 Nunito,sans-serif}
.howto .rb h3{font:700 19px Fredoka,Nunito,sans-serif;margin:12px 0 4px;color:#7a3f22}.howto .rb h3:first-child{margin-top:0}
.howto .rb ul{margin:4px 0;padding-left:22px}.howto .rb li{margin:3px 0}.howto .rb p{margin:4px 0}
.howto .rb .close{margin-top:10px}`;
document.head.appendChild(st);
const d=document.createElement('details');d.className='howto';
d.innerHTML=`<summary>How to play</summary><div class="rb">${R[id][1]}<button class="btn alt close" type="button">Got it</button></div>`;
d.querySelector('.close').onclick=()=>{d.open=false;d.querySelector('summary').focus()};
const head=document.querySelector('.head,.top');
if(head)head.after(d);else document.body.prepend(d);
})();
