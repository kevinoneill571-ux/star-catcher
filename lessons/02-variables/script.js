// ============================================================
//  LESSON 2 — Variables: teaching the game to remember
// ============================================================
//
//  Same rules as Lesson 1:
//    • Lines starting with  //  are notes. Don't type on them.
//    • Type each task's code on the EMPTY LINES between
//          // 👇 TYPE BELOW   and   // 👆 TYPE ABOVE
//    • After each task: Save (Cmd+S) → Chrome → Refresh (Cmd+R)
//    • The lesson page has a "Game memory" box that shows what
//      your variables hold. Watch it change as you go!
//
// ============================================================
//
//  WHAT'S A VARIABLE?
//  A variable is a labelled box that holds a value.
//  The game needs to REMEMBER things (score, lives...)
//  and variables are how it remembers.
//
//  There are two kinds of box:
//    const  → a box you fill ONCE. It can never change.
//    let    → a box whose contents CAN change later.
//
// ============================================================


// ------------------------------------------------------------
//  EXAMPLE — already done for you. Don't change it.
// ------------------------------------------------------------
//  Line 1 makes a box labelled  gameTitle  and puts the text
//  "Star Catcher" in it.
//  Line 2 prints whatever is in that box.

const gameTitle = "Star Catcher";
console.log(gameTitle);

//  📖 Full explanation: LESSON.md, section 2.3 and 2.5
//
//  🔍 HOW IT WORKS
//    The computer reads  const gameTitle = "Star Catcher";  as 3 steps:
//      1. const              → "Make a new box, and lock it once it's filled."
//      2. gameTitle          → "Stick the label  gameTitle  on the box."
//      3. = "Star Catcher"   → "Put this text inside."
//    From then on, anywhere you write  gameTitle , the computer looks
//    inside the box and uses "Star Catcher" instead.
//
//  💡 WHY IT WORKS THIS WAY
//    The game's title never changes while you play. Using  const  is
//    a safety lock: if any code ever tries to change it, the computer
//    stops with an error instead of quietly showing the wrong title.
//    Professionals use const by default, and let only when they must.



// ------------------------------------------------------------
//  ✏️ TASK 1 — Store your name
// ------------------------------------------------------------
//  TYPE THESE 2 LINES, putting YOUR name where it says Sam:
//
//      const playerName = "Sam";
//      console.log(playerName);
//
//  Line 1 makes a box called  playerName  holding your name.
//  Line 2 prints what's in the box.
//  Notice: NO quote marks around  playerName  in line 2.
//  That means "look inside the box", not "print the word playerName".
//
//  ✅ Done when: your name appears in the console.

// 👇 TYPE BELOW
const playerName = "Kevin";
console.log(playerName);
// 👆 TYPE ABOVE

//  📖 Full explanation: LESSON.md, section 2.7
//
//  🔍 HOW IT WORKS
//    • The quote marks make "Kevin" a STRING (a piece of text).
//    • In  console.log(playerName)  there are NO quote marks, so the
//      computer treats  playerName  as a LABEL. It finds the box with
//      that label, looks inside, and prints what it finds: Kevin.
//    • With quotes,  console.log("playerName")  would print the
//      word  playerName  itself. Quotes = "this exact text".
//      No quotes = "go look this up".
//
//  💡 WHY IT WORKS THIS WAY
//    • const: your name doesn't change halfway through a game.
//    • Why store it at all, instead of typing "Kevin" everywhere?
//      Because you'll use it in many places: the status message in
//      Task 5, a high-score table later. Store it ONCE, and changing
//      one line updates it everywhere. Repeating the same value all
//      over your code is how bugs sneak in: you update 4 copies and
//      forget the 5th.



// ------------------------------------------------------------
//  ✏️ TASK 2 — Make the score and lives
// ------------------------------------------------------------
//  The score and lives WILL change while you play,
//  so we use  let  (not const).
//
//  TYPE THESE 2 LINES exactly:
//
//      let score = 0;
//      let lives = 3;
//
//  ✅ Done when: the "Game memory" box on the page shows
//     score = 0  and  lives = 3.

// 👇 TYPE BELOW
let score = 0;
let lives = 3;
// 👆 TYPE ABOVE

//  📖 Full explanation: LESSON.md, section 2.5 and 2.6
//
//  🔍 HOW IT WORKS
//    • let  makes a box that can be EMPTIED AND REFILLED later.
//    • 0 and 3 have no quote marks, so they're NUMBERS, not text.
//      That means the computer can do maths with them (Task 4).
//
//  💡 WHY IT WORKS THIS WAY
//    • Why let? The score goes up every time you catch a star, and
//      lives go down every time you hit a rock. If you'd used const,
//      Task 4 would crash with:  "Assignment to constant variable."
//    • Why numbers and not "0" in quotes? Remember Lesson 1:
//      "10" + "5" gave "105". If score were text, catching a star
//      would glue digits on instead of adding: "0" → "010" → "01010"



// ------------------------------------------------------------
//  ✏️ TASK 3 — Is the game over?
// ------------------------------------------------------------
//  true and false are special values that answer YES/NO
//  questions. They're called BOOLEANS.
//  They do NOT get quote marks.
//
//  TYPE THIS LINE exactly:
//
//      let isGameOver = false;
//
//  ✅ Done when: Game memory shows  isGameOver = false.

// 👇 TYPE BELOW
let isGameOver = false;
// 👆 TYPE ABOVE

//  📖 Full explanation: LESSON.md, section 2.6
//
//  🔍 HOW IT WORKS
//    • A BOOLEAN can only ever be one of two values: true or false.
//      Like a light switch: on or off, nothing in between.
//    • No quote marks!  "false"  in quotes is a STRING, and strings
//      behave very differently. (In a later lesson you'll see that
//      the computer treats the text "false" as if it meant YES. A
//      classic, sneaky bug.)
//
//  💡 WHY IT WORKS THIS WAY
//    • Games constantly ask yes/no questions: Is the game over? Is
//      the left arrow key pressed? Did the ship touch a star?
//      Booleans are the answers to those questions.
//    • In Lesson 9, the game will check  isGameOver  about 60 times
//      every second. While it's false, everything keeps moving. The
//      moment lives reach 0, we'll flip it to true, and the game
//      shows "GAME OVER".
//    • That's also why it's  let : it starts false and later becomes true.
//    • Why start the name with "is"? It makes the code read like a
//      question in plain English:  if (isGameOver) { ... }



// ------------------------------------------------------------
//  ✏️ TASK 4 — Pretend to play
// ------------------------------------------------------------
//  The player catches 3 stars (10 points each),
//  then hits a rock and loses 1 life.
//
//  TYPE THESE 6 LINES exactly:
//
//      score = score + 10;
//      score = score + 10;
//      score = score + 10;
//      lives = lives - 1;
//      console.log(score);
//      console.log(lives);
//
//  Notice: no  let  this time. (The explanation below says why.)
//
//  ✅ Done when: the console shows 30 and 2.

// 👇 TYPE BELOW
score = score + 10;
score = score + 10;
score = score + 10;
lives = lives - 1;
console.log(score);
console.log(lives);
// 👆 TYPE ABOVE

//  📖 Full explanation: LESSON.md, section 2.4
//
//  🔍 HOW IT WORKS
//    In code,  =  does NOT mean "equals". It means "STORE":
//    "work out the right side, then put the answer in the box on
//    the left."  So for  score = score + 10;  the computer:
//      1. Looks in the score box ........ finds 0
//      2. Adds 10 ....................... gets 10
//      3. Stores 10 back in the score box
//    Run it 3 times and the box goes:  0 → 10 → 20 → 30
//    And  lives = lives - 1;  takes lives from 3 → 2.
//
//    Why no  let  here?  let  means "make a NEW box". The boxes
//    already exist from Task 2. Writing  let score  again would
//    crash with:  "Identifier 'score' has already been declared."
//
//  💡 WHY IT WORKS THIS WAY
//    • This is exactly what the real game will do. When the ship
//      touches a star, it will run  score = score + 10;
//    • ORDER MATTERS: code runs top to bottom. Your two console.log
//      lines come AFTER the changes, so they print 30 and 2. Put them
//      at the top of this task and they'd print 0 and 3.
//    • You'll often see a shortcut in real code:  score += 10;
//      It means exactly the same thing.



// ------------------------------------------------------------
//  ✏️ TASK 5 — Build a status message
// ------------------------------------------------------------
//  You can drop variables straight into text using BACKTICKS  `
//  instead of quote marks. On a Mac keyboard, the backtick key
//  is at the top-left, just below Esc (next to the 1 key).
//
//  Inside backticks, anything inside  ${ }  gets swapped for the
//  value in that box.
//
//  TYPE THESE 2 LINES exactly (it's one long line, then a short one):
//
//      const statusMessage = `${playerName} has ${score} points and ${lives} lives left`;
//      console.log(statusMessage);
//
//  ✅ Done when: the console shows something like
//     Sam has 30 points and 2 lives left

// 👇 TYPE BELOW
const statusMessage = `${playerName} has ${score} points and ${lives} lives left`;
console.log(statusMessage);
// 👆 TYPE ABOVE

//  📖 Full explanation: LESSON.md, section 2.8
//
//  🔍 HOW IT WORKS
//    • Backticks  `...`  make a TEMPLATE: text with gaps in it.
//    • The computer scans the text for  ${ } , runs whatever is
//      inside each one, and drops the result into that gap:
//        ${playerName} → Kevin    ${score} → 30    ${lives} → 2
//    • This happens ONCE, at the moment this line runs. It's a
//      snapshot. If the score changed later, statusMessage would
//      still say 30 until you build a new message.
//
//  💡 WHY IT WORKS THIS WAY
//    • Without templates, you'd glue text together with  +  like this:
//        playerName + " has " + score + " points and " + lives + " lives left"
//      That's easy to get wrong (missing spaces, missing + signs).
//      The template version reads like the finished sentence.
//    • In the finished game, the score shown at the top of the screen
//      will be built exactly this way, many times a second, so it
//      always shows the latest numbers.
