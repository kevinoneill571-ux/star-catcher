// ============================================================
//  LESSON 1 — Hello, Computer!
// ============================================================
//
//  HOW THIS FILE WORKS — read this first!
//
//  • Lines that start with  //  are NOTES for you.
//    The computer ignores them. Don't type on these lines.
//
//  • Lines WITHOUT  //  are CODE. The computer runs them,
//    one at a time, from the top of the file to the bottom.
//
//  • For each task, you type on the EMPTY LINE between
//    these two markers:
//
//        // 👇 TYPE BELOW
//                              <-- your code goes here
//        // 👆 TYPE ABOVE
//
//  • After EVERY task, do these 4 steps:
//      1. Save this file ................ Cmd + S
//      2. Switch to Chrome (the lesson page)
//      3. Refresh the page .............. Cmd + R
//      4. Look for a ✅ next to the task on the page,
//         and your output in the console (Cmd + Option + J)
//
//  • Heads up: when you type ( or " VS Code sometimes adds the
//    closing ) or " for you. That's normal. Just make sure your
//    finished line looks EXACTLY like the example — no extras.
//
// ============================================================


// ------------------------------------------------------------
//  EXAMPLE — already done for you. Don't change it.
// ------------------------------------------------------------
//  The line below tells the computer:
//  "print this message in the console."
//  Open Chrome's console (Cmd + Option + J) and you'll see it.

console.log("Hello from my very first program!");

//  📖 Full explanation: LESSON.md, section 1.5
//
//  🔍 HOW IT WORKS
//    Each piece of  console.log("...");  has one job:
//      console   → a tool built into the browser
//      .         → "the thing that belongs to". So console.log means
//                  "the log ability that belongs to console"
//      log       → write one line of output
//      ( )       → "do it NOW, using what's inside"
//      " "       → the start and end of a piece of text
//      ;         → end of this instruction (like a full stop)
//
//  💡 WHY IT WORKS THIS WAY
//    The console is your window INTO a running program. People
//    playing your game never see it. It's just for you.
//    console.log is the #1 tool for answering "what is my code
//    actually doing right now?" Professionals use it every day.
//    When the game misbehaves later, you'll log the ship's position
//    or the score to find out why.



// ------------------------------------------------------------
//  ✏️ TASK 1 — Say hello to yourself
// ------------------------------------------------------------
//  TYPE THIS on the empty line below, but put YOUR name
//  where it says Sam:
//
//      console.log("Hi, I'm Sam!");
//
//  Check these 4 things carefully:
//    • console.log   is all lowercase, with a dot in the middle
//    • ( )           round brackets go around the message
//    • " "           quote marks go around the words
//    • ;             a semicolon at the very end
//
//  ✅ Done when: your message appears in the console,
//     and Task 1 has a tick on the lesson page.

// 👇 TYPE BELOW
console.log("Hi, I'm Kevin!");
// 👆 TYPE ABOVE

//  📖 Full explanation: LESSON.md, section 1.6
//
//  🔍 HOW IT WORKS
//    Same pattern as the example. The computer does NOT understand
//    the words inside the quotes. It just copies them, letter for
//    letter, into the console.
//    The apostrophe in  I'm  is fine because the text is wrapped
//    in DOUBLE quotes " ". If you'd wrapped it in single quotes,
//    'Hi, I'm Kevin!'  , the apostrophe would END the text early,
//    and you'd get an error.
//
//  💡 WHY IT WORKS THIS WAY
//    The computer never guesses what you meant. Every bracket,
//    quote and dot has exactly one job, so a single missing symbol
//    changes the meaning. That's frustrating at first, but it's
//    also why programs do exactly the same thing every time.



// ------------------------------------------------------------
//  ✏️ TASK 2 — Let the computer do maths
// ------------------------------------------------------------
//  The computer is a very fast calculator.
//  In code,  *  means "multiply".
//  Numbers do NOT get quote marks.
//
//  TYPE THIS exactly on the empty line below
//  (it works out how many hours are in a year):
//
//      console.log(365 * 24);
//
//  ✅ Done when: the console shows 8760.

// 👇 TYPE BELOW
console.log(365 * 24);
// 👆 TYPE ABOVE

//  📖 Full explanation: LESSON.md, section 1.7
//
//  🔍 HOW IT WORKS
//    No quotes, so the computer sees NUMBERS, not text.
//    It works out  365 * 24  FIRST, gets 8760, and THEN hands
//    8760 to console.log. Whatever is inside the ( ) is always
//    worked out before it's used.
//    The maths symbols:   +  add    -  subtract
//                         *  multiply    /  divide
//
//  💡 WHY IT WORKS THIS WAY
//    *  is used instead of  ×  because there's no × key on a keyboard.
//    Almost everything in a game is maths. Every frame, a falling
//    star moves with something like  y = y + speed .
//    The computer does sums like this millions of times a second.



// ------------------------------------------------------------
//  ✏️ TASK 3 — Text vs numbers
// ------------------------------------------------------------
//  TYPE BOTH of these lines exactly — one on each empty line below:
//
//      console.log("10" + "5");
//      console.log(10 + 5);
//
//  🤔 Before you refresh, GUESS what each one will print.
//     They look almost the same... but they're not!
//
//  ✅ Done when: the console shows 105 and then 15.
//
//  Why? Quote marks turn something into TEXT.
//    "10" + "5"  →  text + text  →  sticks them together  →  105
//     10  +  5   →  number + number  →  adds them  →  15

// 👇 TYPE BELOW
console.log ("10" + "5");
console.log (10 + 5);

// 👆 TYPE ABOVE

//  📖 Full explanation: LESSON.md, section 1.6 and 1.7
//
//  🔍 HOW IT WORKS
//    The  +  symbol has TWO jobs, and it picks one by looking at
//    what's on each side:
//      number + number  →  ADD them ............ 10 + 5     → 15
//      text + anything  →  JOIN them together .. "10" + "5" → "105"
//    Joining text is called CONCATENATION (you'll hear this word).
//
//  💡 WHY IT WORKS THIS WAY
//    Joining is handy for building messages:  "Score: " + 30
//    But it causes a VERY common real-world bug. Anything a person
//    types into a box on a website arrives as TEXT, even if it
//    looks like a number. So  "5" + 5  gives "55", not 10.
//    Lesson: always know what TYPE your values are.



// ------------------------------------------------------------
//  ✏️ TASK 4 — Fix your first bug 🐛
// ------------------------------------------------------------
//  This task BREAKS your program on purpose, so you can practise
//  fixing it. Every programmer does this every day.
//
//  The line between the markers below has a mistake in it.
//  Right now it's switched off, because it starts with  //
//
//  STEP 1: Switch the line ON. Delete the  //  and the space
//          at the very start of the line. Nothing else!
//
//  STEP 2: Save and refresh. The page will turn red and say
//          "Your script crashed". That's EXPECTED. Don't worry.
//          (Notice that even your Task 1–3 messages disappeared.
//           One broken line stops the WHOLE file from running.)
//
//  STEP 3: Open the console (Cmd + Option + J). You'll see a red
//          error. On the right side it says  script.js:  and a
//          number. That number is the LINE where the problem is.
//          VS Code shows line numbers down the left edge.
//
//  STEP 4: Find the mistake on that line.
//          Hint: count the quote marks  "  — every piece of text
//          needs one at the START and one at the END.
//
//  STEP 5: Fix it, save, and refresh.
//
//  ✅ Done when: the console shows  I fixed my first bug!
//     and all 4 tasks have ticks. 🎉

// 👇 TYPE BELOW
console.log("I fixed my first bug!");
// 👆 TYPE ABOVE

//  📖 Full explanation: LESSON.md, section 1.9
//
//  🔍 HOW IT WORKS
//    Before running ANY of your code, the computer first reads the
//    whole file to check the grammar. This is called PARSING.
//    The missing  "  meant the text never ended. It swallowed the
//    )  and  ;  and everything after. The grammar check failed,
//    so the computer refused to run a single line. That's why your
//    Task 1–3 messages vanished too.
//    A grammar error is called a  SyntaxError .
//
//  💡 WHY IT WORKS THIS WAY
//    All-or-nothing is a safety feature: it's better to run NOTHING
//    than to run half of a broken program.
//    Tip: the line number in the error is where the computer
//    NOTICED the problem. Usually that's the right line, but
//    sometimes the real mistake is on the line just above. Check both.
//    (Later you'll meet errors found WHILE the code is running. Those
//    stop at the broken line, but the lines above it still run.)
