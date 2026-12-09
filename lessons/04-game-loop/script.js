// ============================================================
//  LESSON 4 — The Game Loop: things start to move!
// ============================================================
//
//  Same rules as before:
//    • Lines starting with  //  are notes. Don't type on them.
//    • Type each task's code on the EMPTY LINES between
//          // 👇 TYPE BELOW   and   // 👆 TYPE ABOVE
//    • After each task: Save (Cmd+S) → Chrome → Refresh (Cmd+R)
//
//  NEW IN THIS LESSON: Tasks 5 and 6 ask you to go BACK and
//  change code you wrote in earlier tasks. They tell you exactly
//  which line to find and what to change it to.
//
// ============================================================


// ------------------------------------------------------------
//  FROM LESSON 3 — already done for you. Don't change it.
// ------------------------------------------------------------
//  This is the finished code from Lesson 3, tidied up.
//  One small change: painting the night sky is now a function
//  called drawSky, because we'll need to do it over and over.
//  📖 Why: LESSON.md, section 4.3

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

function drawSky() {
  ctx.fillStyle = "#0b1026";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawStar(x, y) {
  ctx.fillStyle = "gold";
  ctx.beginPath();
  ctx.arc(x, y, 8, 0, Math.PI * 2);
  ctx.fill();
}

function drawShip(x, y) {
  ctx.fillStyle = "deepskyblue";
  ctx.fillRect(x, y, 50, 20);
}

function drawRock(x, y, size) {
  ctx.fillStyle = "gray";
  ctx.beginPath();
  ctx.arc(x, y, size, 0, Math.PI * 2);
  ctx.fill();
}

function centerX(width) {
  return (canvas.width - width) / 2;
}



// ------------------------------------------------------------
//  ✏️ TASK 1 — The game's memory: where is the star?
// ------------------------------------------------------------
//  To move a star, the game has to REMEMBER where it is right
//  now (its y position) and how fast it falls.
//
//  TYPE THESE 2 LINES exactly:
//
//      let starY = 0;
//      const starSpeed = 2;
//
//  starY is  let  because it will change every frame.
//  starSpeed is  const  because the speed never changes.
//
//  ✅ Done when: the "Game memory" box on the page shows
//     starY = 0  and  starSpeed = 2.

// 👇 TYPE BELOW
let starY = 0;
const starSpeed = 2;


// 👆 TYPE ABOVE
//  (The third empty line is for Task 6. Leave it empty for now.)

//  (Read this AFTER you've finished the task and it has a ✅.)
//
//  📖 Full explanation: LESSON.md, section 4.4
//
//  🔍 HOW IT WORKS
//    Two ordinary variables, exactly like score and lives in
//    Lesson 2. starY holds a number of pixels down from the top.
//
//  💡 WHY IT WORKS THIS WAY
//    In a game, everything that can change is stored as a
//    variable. Moving something = changing its number.
//    The picture on screen is just a DRAWING of those numbers.



// ------------------------------------------------------------
//  ✏️ TASK 2 — Draw one frame
// ------------------------------------------------------------
//  A "frame" is one complete picture of the game.
//  This function paints one: sky first, then the star, then
//  the ship. Notice the star uses  starY  instead of a number.
//
//  TYPE THESE 7 LINES exactly (the middle 3 are indented):
//
//      function draw() {
//        drawSky();
//        drawStar(240, starY);
//        drawShip(centerX(50), 590);
//      }
//
//      draw();
//
//  The last line CALLS draw once, so you can see the frame.
//  draw() has empty brackets because it needs no inputs.
//
//  ✅ Done when: you see a star at the very top-middle of the
//     canvas (half of it is cut off: that's expected!) and the
//     ship at the bottom.

// 👇 TYPE BELOW
function draw() {
  drawSky();
  drawStar(240, starY);
  drawShip(centerX(50), 590);
}

draw();







// 👆 TYPE ABOVE

//  (Read this AFTER you've finished the task and it has a ✅.)
//
//  📖 Full explanation: LESSON.md, sections 4.3 and 4.5
//
//  🔍 HOW IT WORKS
//    draw() reads the CURRENT value of starY and paints the star
//    there. Right now starY is 0, so the star's centre is on the
//    top edge, and only its bottom half is on the canvas.
//
//  💡 WHY IT WORKS THIS WAY
//    The sky is painted FIRST so it wipes away the old picture.
//    Then everything else is painted on top (the painter's
//    algorithm from Lesson 3). draw() never CHANGES anything.
//    It only SHOWS what the variables currently say.



// ------------------------------------------------------------
//  ✏️ TASK 3 — Move things forward one step
// ------------------------------------------------------------
//  This function moves the star down by its speed.
//  It changes the numbers, but doesn't draw anything.
//
//  TYPE THESE 3 LINES exactly (the middle one is indented):
//
//      function update() {
//        starY = starY + starSpeed;
//      }
//
//  Nothing will LOOK different yet. update() is written but
//  nothing calls it yet. That's Task 4's job.
//
//  ✅ Done when: Task 3 has a tick.

// 👇 TYPE BELOW
function update() {
  starY = starY + starSpeed;
}


// 👆 TYPE ABOVE

//  (Read this AFTER you've finished the task and it has a ✅.)
//
//  📖 Full explanation: LESSON.md, section 4.5
//
//  🔍 HOW IT WORKS
//    The same "read, calculate, store back" pattern as
//    score = score + 10 in Lesson 2. Each time update() runs,
//    starY goes up by 2: 0 → 2 → 4 → 6 ...
//    (A bigger y means LOWER on the screen. Remember Lesson 3!)
//
//  💡 WHY IT WORKS THIS WAY
//    Games split their work into two jobs:
//      update() → change the numbers (the game's "rules")
//      draw()   → show the numbers  (the game's "picture")
//    Keeping them apart means each is simple, and you can change
//    how things LOOK without breaking how they BEHAVE.



// ------------------------------------------------------------
//  ✏️ TASK 4 — The game loop: make it run forever
// ------------------------------------------------------------
//  This is the heart of every video game ever made:
//  update, draw, repeat... about 60 times every second.
//
//  TYPE THESE 7 LINES exactly (the middle 3 are indented):
//
//      function gameLoop() {
//        update();
//        draw();
//        requestAnimationFrame(gameLoop);
//      }
//
//      requestAnimationFrame(gameLoop);
//
//  ⚠️ VERY IMPORTANT: in the  requestAnimationFrame  lines,
//  write  gameLoop  with NO brackets after it. Not gameLoop().
//  The chapter (section 4.7) explains why this matters so much.
//
//  ✅ Done when: the star FALLS down the screen! 🌠
//     (It falls off the bottom and disappears. Task 5 fixes that.)

// 👇 TYPE BELOW
function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
  }

  requestAnimationFrame(gameLoop);






// 👆 TYPE ABOVE

//  (Read this AFTER you've finished the task and it has a ✅.)
//
//  📖 Full explanation: LESSON.md, sections 4.6, 4.7 and 4.8
//
//  🔍 HOW IT WORKS
//    requestAnimationFrame means: "Browser, next time you're about
//    to refresh the screen, please run this function for me."
//    gameLoop does one update, one draw, then asks to be run again
//    at the NEXT screen refresh. And again. And again.
//
//  💡 WHY IT WORKS THIS WAY
//    Writing  gameLoop  without brackets HANDS OVER the function
//    for the browser to run later. Writing  gameLoop()  would run
//    it RIGHT NOW, which would call itself, which would call
//    itself... forever, until it crashes.
//    The browser decides WHEN to call it: right before each
//    screen refresh, so the animation is smooth.



// ------------------------------------------------------------
//  ✏️ TASK 5 — Wrap around: send the star back to the top
// ------------------------------------------------------------
//  The star falls off the bottom and never comes back.
//  Let's make it reappear at the top, like it's looping round.
//
//  This task CHANGES a line you already wrote. No new lines!
//
//  STEP 1: Scroll up to your update function from Task 3.
//  STEP 2: Find this line inside it:
//
//      starY = starY + starSpeed;
//
//  STEP 3: Change it to this:
//
//      starY = (starY + starSpeed) % canvas.height;
//
//  %  is the REMAINDER operator (you may have tried it in the
//  Lesson 1 experiments). It makes the number "wrap around"
//  like the hands of a clock going past 12.
//
//  ✅ Done when: the star falls, disappears off the bottom,
//     and reappears at the top, forever.

//  (There's nothing to type here. Your change goes in Task 3.)

//  (Read this AFTER you've finished the task and it has a ✅.)
//
//  📖 Full explanation: LESSON.md, section 4.10
//
//  🔍 HOW IT WORKS
//    a % b gives the REMAINDER after dividing a by b.
//    canvas.height is 640, so:
//        100 % 640 = 100    (no change while it's on screen)
//        640 % 640 = 0      (reached the bottom → back to the top)
//        642 % 640 = 2
//
//  💡 WHY IT WORKS THIS WAY
//    Remainders always stay between 0 and (b − 1). So starY can
//    never go past the bottom. It's the same maths as a clock:
//    14 o'clock is 2 o'clock, because 14 % 12 = 2.



// ------------------------------------------------------------
//  ✏️ TASK 6 — Add a falling rock
// ------------------------------------------------------------
//  Time to put everything together. Adding a rock means changing
//  THREE places, because a moving thing always needs:
//     memory (a variable) + rules (update) + picture (draw)
//
//  STEP 1 — Memory. Scroll up to Task 1. Add this as a NEW line
//           between Task 1's markers, right below starSpeed:
//
//      let rockY = 0;
//
//  STEP 2 — Rules. Scroll up to your update function (Task 3).
//           Add this as a NEW line inside the { }, right below
//           the starY line:
//
//      rockY = (rockY + 4) % canvas.height;
//
//  STEP 3 — Picture. Scroll up to your draw function (Task 2).
//           Add this as a NEW line inside the { }, right below
//           the drawStar line:
//
//      drawRock(120, rockY, 20);
//
//  ✅ Done when: a grey rock falls on the left, twice as fast
//     as the star (speed 4 vs 2), and wraps round too.

//  (There's nothing to type here. Your changes go in Tasks 1, 2 and 3.)

//  (Read this AFTER you've finished the task and it has a ✅.)
//
//  📖 Full explanation: LESSON.md, section 4.11
//
//  🔍 HOW IT WORKS
//    Every frame, gameLoop calls update (which now moves BOTH the
//    star and the rock) and then draw (which now paints BOTH).
//    You didn't have to touch gameLoop at all.
//
//    Why does  let rockY = 0;  go up in Task 1, not down here?
//    Because Task 2's  draw();  line runs straight away, and draw
//    now uses rockY. If rockY were created further down the file,
//    draw would try to use it before it exists → ReferenceError.
//    Rule: create a variable ABOVE the first line that uses it.
//
//  💡 WHY IT WORKS THIS WAY
//    That's the payoff of splitting the work into update and draw:
//    adding something new to the game is always the same 3 steps.
//    Memory, rules, picture. You'll use this pattern for every
//    new thing you ever add to a game.
