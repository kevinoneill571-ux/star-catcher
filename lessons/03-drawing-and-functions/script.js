// ============================================================
//  LESSON 3 — Drawing & Functions: the game appears!
// ============================================================
//
//  Same rules as before:
//    • Lines starting with  //  are notes. Don't type on them.
//    • Type each task's code on the EMPTY LINES between
//          // 👇 TYPE BELOW   and   // 👆 TYPE ABOVE
//    • After each task: Save (Cmd+S) → Chrome → Refresh (Cmd+R)
//    • This time you'll SEE your work: it's drawn on the dark
//      rectangle (the "canvas") on the lesson page.
//
//  NEW: some tasks have lines that are INDENTED (pushed in with
//  spaces). Press Tab to indent, or type 2 spaces. Indenting
//  doesn't change what the code does. It just makes it easier
//  to read, like paragraphs in a book.
//
// ============================================================


// ------------------------------------------------------------
//  SETUP — already done for you. Don't change it.
// ------------------------------------------------------------
//  These 2 lines find the canvas on the web page and get a
//  "paintbrush" for it. We call the paintbrush  ctx.

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

//  Paint the whole canvas dark blue (the night sky).
//  fillStyle = which colour to paint with
//  fillRect(x, y, width, height) = paint a rectangle
//  Position (0, 0) is the TOP-LEFT corner.
//  x goes RIGHT →    y goes DOWN ↓

ctx.fillStyle = "#0b1026";
ctx.fillRect(0, 0, canvas.width, canvas.height);

//  📖 Full explanation: LESSON.md, section 3.3 to 3.6
//
//  🔍 HOW IT WORKS
//    • document                → the whole web page (index.html)
//    • .getElementById("game") → find the thing on the page with
//                                id="game". That's the <canvas>.
//    • .getContext("2d")       → get the 2D drawing toolkit for it.
//                                We store it in  ctx  so we can use
//                                ctx.fillRect, ctx.arc and so on.
//    • ctx.fillStyle = ...     → a SETTING. It stays that colour
//                                until you change it, like dipping
//                                a brush in paint.
//    • canvas.width            → the dot reads a value that belongs
//                                to the canvas: 480.
//
//  💡 WHY IT WORKS THIS WAY
//    • index.html describes WHAT is on the page. script.js describes
//      what it DOES. The id "game" is the bridge between the two files.
//    • We write  canvas.width  instead of typing 480. If the canvas
//      size ever changes, this code still fills all of it.
//      (Same idea as storing playerName once in Lesson 2.)
//    • Why does y go DOWN? Screens are drawn row by row from the top,
//      like reading a page. So row 0 is the top row.



// ------------------------------------------------------------
//  EXAMPLE — a FUNCTION. Already done for you. Don't change it.
// ------------------------------------------------------------
//  A function is a reusable recipe with a name.
//  This one is called  drawStar. It draws a gold circle.
//
//  x and y in the brackets are its INPUTS (called parameters):
//  you tell it WHERE to draw each time you use it.
//
//  Everything between {  and  } is the recipe itself.

function drawStar(x, y) {
  ctx.fillStyle = "gold";
  ctx.beginPath();
  ctx.arc(x, y, 8, 0, Math.PI * 2);
  ctx.fill();
}

//  Writing a recipe doesn't cook anything! You have to USE it.
//  This line USES (or "calls") drawStar: x = 100, y = 80.

drawStar(100, 80);

//  📖 Full explanation: LESSON.md, section 3.8 and 3.9
//
//  🔍 HOW IT WORKS
//    • function drawStar(x, y) { ... }  only STORES the recipe.
//      Nothing is drawn yet.
//    • drawStar(100, 80)  RUNS it. The computer jumps into the
//      recipe, sets x = 100 and y = 80, runs the 4 lines inside
//      { }, then jumps back and carries on.
//    • ctx.beginPath()  → start a new shape
//      ctx.arc(x, y, 8, 0, Math.PI * 2) → trace a circle: centre (x, y),
//          radius 8, all the way round. Math.PI * 2 means "a full
//          circle" (the way computers measure angles).
//      ctx.fill()       → paint the shape with the current fillStyle
//
//  💡 WHY IT WORKS THIS WAY
//    • Without beginPath(), each new circle would be added to the
//      SAME shape as the last one, and fill() would repaint all of them.
//    • A recipe means 50 stars = 50 short lines, not 200 long ones.
//      Want white stars instead? Change "gold" in ONE place.



// ------------------------------------------------------------
//  ✏️ TASK 1 — Draw more stars
// ------------------------------------------------------------
//  Use the drawStar recipe 3 more times, at different places.
//
//  TYPE THESE 3 LINES exactly:
//
//      drawStar(300, 150);
//      drawStar(60, 300);
//      drawStar(400, 420);
//
//  ✅ Done when: you see 4 gold stars on the canvas.
//  🤔 Afterwards, try changing the numbers. The canvas is
//     480 wide and 640 tall. Where does (240, 320) go?

// 👇 TYPE BELOW
drawStar(300, 150);
drawStar(60, 300);
drawStar(400, 420);


// 👆 TYPE ABOVE

//  (Read this AFTER you've finished the task and it has a ✅.)
//
//  📖 Full explanation: LESSON.md, section 3.9
//
//  🔍 HOW IT WORKS
//    Each line runs the same drawStar recipe with different inputs.
//    Inputs are matched IN ORDER: the 1st number becomes x and the
//    2nd becomes y. So  drawStar(150, 300)  and  drawStar(300, 150)
//    put stars in different places.
//
//  💡 WHY IT WORKS THIS WAY
//    In Lesson 7 you won't type these lines by hand. A LOOP will run
//    drawStar once for every star in a list, dozens of times every
//    frame. That only works because drawing a star is a function.



// ------------------------------------------------------------
//  ✏️ TASK 2 — Write your own function: drawShip
// ------------------------------------------------------------
//  Now YOU write a recipe. It draws the player's ship:
//  a blue rectangle, 50 wide and 20 tall.
//
//  TYPE THESE 6 LINES exactly (the middle 2 are indented):
//
//      function drawShip(x, y) {
//        ctx.fillStyle = "deepskyblue";
//        ctx.fillRect(x, y, 50, 20);
//      }
//
//      drawShip(215, 590);
//
//  Lines 1–4 WRITE the recipe. Line 6 USES it.
//  (Line 5 is empty — it's just breathing room.)
//
//  ✅ Done when: a blue ship appears at the bottom of the canvas.
//     (You may need to scroll down on the page to see it.)

// 👇 TYPE BELOW
function drawShip(x, y) {
  ctx.fillStyle = "deepskyblue";
  ctx.fillRect(x, y, 50, 20);
}

drawShip(centerX(50), 590);








// 👆 TYPE ABOVE

//  (Read this AFTER you've finished the task and it has a ✅.)
//
//  📖 Full explanation: LESSON.md, section 3.7
//
//  🔍 HOW IT WORKS
//    • ctx.fillRect(x, y, 50, 20)  paints a rectangle whose TOP-LEFT
//      corner is at (x, y), 50 wide and 20 tall.
//      Careful: for arc() in drawStar, (x, y) is the CENTRE.
//      Different tools, different rules. That's what MDN is for.
//    • The 2 lines inside { } are indented so you can SEE they belong
//      to the function. The computer doesn't care; humans do.
//
//  💡 WHY IT WORKS THIS WAY
//    • 590: the canvas is 640 tall and the ship is 20 tall, so
//      y = 590 leaves a 30-pixel gap below it.
//    • 215: (480 − 50) ÷ 2. That puts the ship exactly in the middle.
//    • Why a function for just ONE ship? Because soon the ship will be
//      redrawn about 60 times a second, at a new x every time you
//      steer. Function names start with a verb (draw, move, check) so
//      you can tell what they DO.



// ------------------------------------------------------------
//  ✏️ TASK 3 — A function with 3 inputs: drawRock
// ------------------------------------------------------------
//  Rocks come in different sizes, so this recipe takes a THIRD
//  input: size. Compare it to drawStar above. The only
//  differences are the colour and that  8  became  size.
//
//  TYPE THESE 9 LINES exactly:
//
//      function drawRock(x, y, size) {
//        ctx.fillStyle = "gray";
//        ctx.beginPath();
//        ctx.arc(x, y, size, 0, Math.PI * 2);
//        ctx.fill();
//      }
//
//      drawRock(200, 250, 10);
//      drawRock(350, 330, 25);
//
//  ✅ Done when: you see a small grey rock and a big grey rock.

// 👇 TYPE BELOW
function drawRock(x, y, sixe) {
  ctx.fillStyle = "gray";
  ctx.beginPath();
  ctx.arc(x, y, sixe, 0, Math.PI * 2);
  ctx.fill();
}

drawRock(200, 250, 10);
drawRock(350, 330, 25)










// 👆 TYPE ABOVE

//  (Read this AFTER you've finished the task and it has a ✅.)
//
//  📖 Full explanation: LESSON.md, section 3.9
//
//  🔍 HOW IT WORKS
//    • The third input,  size , is used where drawStar had a fixed 8.
//      So  drawRock(200, 250, 10)  draws a circle of radius 10.
//    • Parameters (x, y, size) only exist INSIDE the function. Outside
//      it,  size  means nothing. Try  console.log(size);  at the very
//      bottom of the file and read the error (then delete that line).
//
//  💡 WHY IT WORKS THIS WAY
//    Parameters turn a fixed recipe into a flexible one. Rule of
//    thumb: if two things differ only by a number, make that number
//    an input. One drawRock beats drawSmallRock + drawBigRock.



// ------------------------------------------------------------
//  ✏️ TASK 4 — A function that gives back an answer: centerX
// ------------------------------------------------------------
//  Some recipes don't draw anything. They work something out
//  and hand the answer back, using the word  return.
//
//  This one works out the x position that puts something
//  in the exact middle of the canvas:
//     (canvas width − thing's width) ÷ 2
//  In code,  /  means "divide".
//
//  STEP 1 — TYPE THESE 3 LINES exactly:
//
//      function centerX(width) {
//        return (canvas.width - width) / 2;
//      }
//
//  STEP 2 — Go back up to Task 2. Change the line
//
//      drawShip(215, 590);
//  to
//      drawShip(centerX(50), 590);
//
//  Now the ship is centred by maths, not by guessing 215!
//
//  ✅ Done when: Task 4 has a tick and the ship is still in
//     the middle at the bottom.

// 👇 TYPE BELOW
function centerX(width) {
  return (canvas.width - width) / 2;
}





// 👆 TYPE ABOVE

//  (Read this AFTER you've finished the task and it has a ✅.)
//
//  📖 Full explanation: LESSON.md, section 3.11 and 3.12
//
//  🔍 HOW IT WORKS
//    • return  hands an answer BACK to wherever the function was used,
//      and ends the function right there.
//    • drawShip(centerX(50), 590)  is worked out INSIDE-OUT, like
//      brackets in maths:
//        1. centerX(50) runs first → (480 − 50) / 2 → gives back 215
//        2. That answer takes its place → drawShip(215, 590)
//    • Forget  return  and the function gives back  undefined
//      ("nothing"), so the ship would silently not appear.
//
//  💡 WHY IT WORKS THIS WAY
//    • Working out and drawing are kept separate, so centerX works for
//      ANYTHING: the title text, a "Game Over" box, a wider ship.
//    • 215 was a "magic number": correct, but nobody could tell where
//      it came from. centerX(50) explains itself, and it stays correct
//      if the canvas or the ship changes size.
