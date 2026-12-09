# Chapter 4 · The Game Loop

> **In this chapter** the game starts to move. You'll learn how animation actually works, why the whole screen is redrawn many times a second, and how every video game is organised around one small loop of code.
> **Time:** about 50 minutes of reading, plus 30 minutes for the tasks.

### Learning objectives

By the end of this chapter you should be able to:

1. Explain how a series of still pictures (**frames**) creates the illusion of movement.
2. Explain why a canvas game **redraws everything** in every frame.
3. Describe the game's **state** and explain why it's kept separate from the drawing code.
4. Explain the **update → draw** split, and what each half is responsible for.
5. Explain why a game can't use a never-ending loop, and how `requestAnimationFrame` solves this.
6. Explain the difference between **passing** a function (`gameLoop`) and **calling** it (`gameLoop()`).
7. Use the **remainder operator** `%` to make a value wrap around.
8. Add a new moving object by changing the three places every moving object needs.

---

## How to use this chapter

1. **Read sections 4.1 to 4.11.** Answer each ✋ **Checkpoint** in your head as you go. Don't type anything yet.
2. **In Chrome:** open this lesson's page and open the console (`Cmd + Option + J`):
   ```
   lessons/04-game-loop/index.html   (drag this file into Chrome)
   ```
3. **In VS Code:** open `lessons/04-game-loop/script.js`. The top part is your finished code from Lesson 3, already typed in for you.
4. **Do the tasks.** Tasks 1–4 are typed between `👇 TYPE BELOW` and `👆 TYPE ABOVE`, as before. **Tasks 5 and 6 are new:** they ask you to go back and change code you wrote in earlier tasks, and tell you exactly where.
5. After each task: **Save** (`Cmd + S`) → **Chrome** → **Refresh** (`Cmd + R`). This page takes about a second to check, because it watches whether things move. Keep an eye on the live **Game memory** box.
6. Answer the **Review questions** at the end.

---

## 4.1 Overview: the tools used in this lesson

**Tools the browser gives you:**

| Tool | What it looks like | What it does | Section |
|---|---|---|---|
| **`requestAnimationFrame`** | `requestAnimationFrame(gameLoop);` | Asks the browser to run a function **once**, just before the screen next refreshes. | 4.7 |
| **`%` (remainder)** | `642 % 640` | An operator that gives the remainder after division. Used to make values wrap around. | 4.10 |

**Functions already written for you (from Lesson 3):**

| Function | What it does |
|---|---|
| `drawSky()` | Paints the whole canvas dark blue. New: it used to be two loose lines; now it's a function, because we need to repeat it every frame (section 4.3). |
| `drawStar(x, y)`, `drawShip(x, y)`, `drawRock(x, y, size)` | Paint one star, ship or rock. |
| `centerX(width)` | Returns the x position that centres something of that width. |

**Things you'll write:**

| Thing | Kind | Job | Section |
|---|---|---|---|
| `starY`, `starSpeed`, `rockY` | variables | The game's **state**: where things are and how fast they move. | 4.4 |
| `draw()` | function | Paints one complete **frame** from the current state. Changes nothing. | 4.3, 4.5 |
| `update()` | function | Moves the game forward one step by changing the state. Draws nothing. | 4.5 |
| `gameLoop()` | function | Calls `update`, then `draw`, then asks to be run again next frame. | 4.6 |

### How they fit together

```
                 ┌─────────────────────────────────────────────┐
                 │                gameLoop()                   │
                 │                                             │
   the browser   │   1. update()  ──changes──▶  starY, rockY   │
   calls this ──▶│                                  │          │
   ~60× a second │   2. draw()    ◀──reads─────────┘          │
                 │        ├─ drawSky()                         │
                 │        ├─ drawStar(240, starY)              │
                 │        ├─ drawRock(120, rockY, 20)          │
                 │        └─ drawShip(centerX(50), 590)        │
                 │                                             │
                 │   3. requestAnimationFrame(gameLoop)        │
                 │        "browser: run me again next frame" ──┼──┐
                 └─────────────────────────────────────────────┘  │
                         ▲                                        │
                         └──────────── next screen refresh ───────┘
```

Read it as a cycle: **update** changes the numbers, **draw** turns the numbers into a picture, and **`requestAnimationFrame`** makes it all happen again on the next screen refresh. That cycle is called the **game loop**.

---

## 4.2 How animation works: frames

### Movement is an illusion

Nothing on a screen actually *moves*. A screen can only show one still picture at a time. What it can do is **replace** that picture with a slightly different one, very quickly.

You've seen this with a **flip book**: each page has a drawing that's slightly different from the last, and when you flick through them fast, your brain blends them together and sees movement. Film works the same way (traditionally 24 pictures per second), and so does every screen.

Each still picture is called a **frame**. The number of frames shown per second is the **frame rate**, measured in **frames per second (fps)**.

### Your screen's refresh rate

Your screen redraws itself a fixed number of times every second, whether anything has changed or not. This is its **refresh rate**, measured in **hertz (Hz)**, meaning "times per second". Most screens refresh at **60 Hz**. Many newer Macs (with "ProMotion" displays) and gaming screens refresh at **120 Hz** or more.

So to animate smoothly, a game needs to produce a new frame **for every screen refresh**: about 60 times a second, or once every 16.7 milliseconds. That's the target the game loop aims for.

```
 Frame 1        Frame 2        Frame 3        Frame 4
 ┌──────┐       ┌──────┐       ┌──────┐       ┌──────┐
 │  ●   │       │      │       │      │       │      │
 │      │  ──▶  │  ●   │  ──▶  │      │  ──▶  │      │
 │      │       │      │       │  ●   │       │      │
 │  ▬   │       │  ▬   │       │  ▬   │       │  ●▬  │
 └──────┘       └──────┘       └──────┘       └──────┘
 starY = 10     starY = 12     starY = 14     starY = 16  ...
```

> **Why it's built this way:** The human visual system blends images that change faster than about 10–15 times per second into smooth motion, and it looks *very* smooth at 60. Matching the screen's own refresh rate means every refresh shows a fresh frame, without any wasted work.

> ✋ **Checkpoint 4.2:** At 60 frames per second, roughly how many milliseconds does the game have to produce each frame?
> <details><summary>Answer</summary>1000 ms ÷ 60 ≈ 16.7 ms.</details>

---

## 4.3 Why we redraw *everything*, every frame

### The canvas has no memory of objects

Remember section 3.12: the canvas doesn't know about "a star" or "a ship". It only stores **pixels**. When you call `drawStar(240, 100)`, the canvas colours some pixels gold and then forgets that a star was ever involved.

That means you **can't tell the canvas "move the star down a bit"**. There *is* no star, only gold pixels. To show the star in a new place, you have to:

1. **Cover up the old picture**, by painting the sky over the whole canvas.
2. **Paint the star again**, in its new position.
3. Paint everything else again too, because step 1 covered it all up.

This is why `drawSky()` is now a function, and why it's the **first** thing `draw()` does: it wipes the canvas clean for the new frame.

### What happens if you don't clear

If you skip `drawSky()`, the old pixels are never covered. Each frame paints the star a little lower, *on top of* every previous star, and you get a smeared trail. (Experiment 2 at the end of this chapter lets you see this for yourself.)

### Immediate mode vs. retained mode

There are two families of drawing systems:

| | **Immediate mode** (canvas) | **Retained mode** (HTML pages) |
|---|---|---|
| What it remembers | Only pixels | A list of objects (headings, buttons...) |
| To move something | Redraw the whole scene | Change the object's position; the system redraws for you |
| Who's in control | You, completely | The system |

The canvas is **immediate mode**: it does exactly what you tell it, immediately, and remembers nothing else. That's more work for you, but it gives you total control and is very fast, which is why it's used for games.

> **Why it's built this way:** Remembering every object and working out what changed takes time and memory. For a game that changes almost everything every frame anyway, it's simpler and faster to just repaint the whole scene from scratch.

> ✋ **Checkpoint 4.3:** Why must `drawSky()` be the *first* line of `draw()`, not the last?
> <details><summary>Answer</summary>Every drawing covers whatever is underneath (the painter's algorithm). Painted last, the sky would cover the star, rock and ship, and you'd see only a dark rectangle.</details>

---

## 4.4 State: the numbers that describe the game

### What state is

If the canvas forgets everything, where does the game *remember* things? In **variables** (Chapter 2).

```js
let starY = 0;
const starSpeed = 2;
let rockY = 0;
```

The complete set of values that describes the game at one moment is called the game's **state**. Right now the state is small: where the star is, how fast it falls, and where the rock is. By the end of the course it will also include the score, lives, every star's position, whether the game is over, and so on.

Here's the key idea of this chapter:

> **The variables are the game. The picture is just a drawing of the variables.**

If you could freeze the game and write down every state variable on paper, you could recreate the exact picture from those numbers alone. That's precisely what `draw()` does, 60 times a second.

### Moving = changing a number

Because the picture is drawn from the state, **moving something on screen means changing a number**. To move the star down, add to `starY`. The next `draw()` will paint it lower, automatically.

### `let` or `const`?

Use Chapter 2's rule (section 2.5):

- `starY` and `rockY` change every frame → `let`.
- `starSpeed` never changes while the game runs → `const`.

> **Why it's built this way:** Separating the game's *data* (state) from its *appearance* (drawing) is one of the most important ideas in software. Professionals call the data the **model** and the drawing the **view**. You'll find this split in websites, phone apps and spreadsheets, not just games. It means you can change how things look without changing how they behave, and vice versa.

---

## 4.5 Splitting the work: `update` and `draw`

Every frame, the game has two separate jobs to do. Good design gives each job its own function.

### `update()`: change the state

```js
function update() {
  starY = starY + starSpeed;
}
```

`update` contains the game's **rules**: how things move, and later, what happens when they collide, when to add points, when the game ends. It changes variables. **It never draws anything.**

Each call moves the game forward by one small step in time, called a **tick**. Here, one tick moves the star down 2 pixels.

### `draw()`: show the state

```js
function draw() {
  drawSky();
  drawStar(240, starY);
  drawShip(centerX(50), 590);
}
```

`draw` turns the current state into a picture. It reads variables but **never changes them.**

### Why keep them apart?

This principle is called **separation of concerns**: each part of a program should be responsible for one thing.

| If you want to... | ...you only change |
|---|---|
| Make stars fall faster | `update` |
| Make stars a different colour | `draw` (or `drawStar`) |
| Pause the game | Stop calling `update`, but keep calling `draw` |
| Show a "replay" | Call `draw` with saved states |

When one function does both jobs, every change risks breaking the other job. When they're apart, each one is short and easy to understand.

There's a strict rule hidden in this design: **`draw` must not change the state.** Imagine if `draw` secretly added 1 to `starY`. Then the star would move faster whenever the game drew more often, which would be a confusing bug. Keeping `draw` "read-only" makes the game predictable.

> ✋ **Checkpoint 4.5:** You want the rock to be red instead of grey. Which function do you change: `update` or something that `draw` uses? What about making the rock fall faster?
> <details><summary>Answer</summary>Colour is appearance → the drawing side (<code>drawRock</code>). Speed is a rule → <code>update</code>.</details>

---

## 4.6 The game loop, and why it can't be a normal loop

### The idea

To animate, the game needs to do this, over and over, forever:

```
 update → draw → (wait for the next screen refresh) → update → draw → ...
```

A sequence of steps that repeats is called a **loop**. In Chapter 7 you'll learn JavaScript's loop statements (like `while` and `for`), which repeat code immediately, as fast as possible. So why not just write "repeat update and draw forever" with one of those?

### The problem: the browser does one thing at a time

The browser runs your JavaScript on the same **thread** (a single line of work) that it uses for everything else on the page: painting the screen, reacting to clicks and key presses, scrolling. It can only do **one of those things at a time**. While your code is running, nothing else happens. The browser can't even show the picture you just drew.

So if your code said "repeat forever, right now", it would never finish, and the browser would never get a turn:

```
 Your code: update, draw, update, draw, update, draw, update, draw ... (never stops)
 Browser:   (waiting ...)  (waiting ...)  (waiting ...)  "Page Unresponsive" ⚠️
```

The screen would freeze on the first frame, the page wouldn't react to anything, and eventually Chrome would offer to kill the page.

### The solution: take turns

Instead, the game does **one frame of work**, then **hands control back** to the browser, after leaving a request: *"please call me again before the next refresh."* The browser gets its turn (it paints your frame on screen and handles any key presses), then calls your function again. Everyone takes turns, many times a second.

```
 Your code:  [ gameLoop ]              [ gameLoop ]              [ gameLoop ]
 Browser:                [ paint, keys ]            [ paint, keys ]           ...
 Time:      ───────────────────────────────────────────────────────────────▶
             ◀── ~16.7 ms ──▶
```

That request is exactly what `requestAnimationFrame` does.

---

## 4.7 `requestAnimationFrame`: passing a function to be called later

```js
function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
```

### What it does

`requestAnimationFrame(gameLoop)` means: *"Browser, the next time you're about to refresh the screen, run `gameLoop` for me."* Then it returns **immediately**, without waiting, and your code carries on (in `gameLoop`, there's nothing left after it, so the function ends and the browser gets its turn).

It runs the function **once**. That's why `gameLoop` asks again as its last step: each frame books the next frame. The last line of the file books the very first one.

### Functions are values

Here's the deep idea. Section 1.5 showed the difference between:

- `console.log` → *referring* to the function (pointing at the kettle)
- `console.log("Hi")` → *calling* it (boiling the water)

In JavaScript, a function is a **value**, just like a number or a string. You can store it in a variable or **pass it as an argument** to another function, *without running it*. That's what `requestAnimationFrame(gameLoop)` does: it hands the browser the function itself, like handing someone a recipe card, so *they* can cook it later.

A function you pass to someone else, for them to call later, is called a **callback** ("call me back when it's time").

### Why the missing brackets matter so much

Compare the two:

| You write | What JavaScript does |
|---|---|
| `requestAnimationFrame(gameLoop)` | Passes the **function itself**. The browser calls it at the next refresh. ✅ |
| `requestAnimationFrame(gameLoop())` | **Calls `gameLoop` right now** (arguments are evaluated first, section 1.7), and passes whatever it returns. |

The second version is a disaster when it's the line *inside* `gameLoop`. Running `gameLoop` reaches its last line, which now calls `gameLoop()` again immediately, which reaches its last line and calls it again... Each call adds a bookmark to the call stack (section 3.10), and none of them ever finish. Within a split second the stack runs out of room and the engine stops with:

```
RangeError: Maximum call stack size exceeded
```

This is called a **stack overflow**. Two brackets make the difference between a working game and a crash. (Experiment 4 lets you see it safely.)

### Why `requestAnimationFrame` and not a timer?

JavaScript also has `setInterval(fn, 16)`, which means "call `fn` every 16 milliseconds". Older games used it. `requestAnimationFrame` is better for two reasons:

1. **It's synchronised with the screen.** Your frame is drawn exactly when the screen is ready for a new picture, so motion is smooth, with no stuttering or half-drawn frames.
2. **It pauses in hidden tabs.** If you switch to another tab, the browser stops calling your loop, saving battery and processing power. (It also means the game pauses when you're not looking at it.)

> ✋ **Checkpoint 4.7:** In `setTimeout(sayHello, 1000)` (which waits 1 second, then calls a function), is `sayHello` being called or passed? What would `setTimeout(sayHello(), 1000)` do differently?
> <details><summary>Answer</summary>Passed, as a callback. With brackets, <code>sayHello</code> would run immediately, and <code>setTimeout</code> would receive its return value (<code>undefined</code>) instead of the function.</details>

---

## 4.8 Is `gameLoop` calling itself?

It looks like `gameLoop` calls itself (it mentions `gameLoop` inside its own body). A function that calls itself is called **recursive**, and the `gameLoop()` mistake in 4.7 really is recursion, which is why it overflows the stack. So why doesn't the correct version overflow?

Because `gameLoop` never actually **calls** itself. It only **asks the browser** to call it later. Look at the call stack (section 3.10) across two frames:

```
 Frame 1:                                  Frame 2 (~16.7 ms later):

   ┌──────────────────────┐                   ┌──────────────────────┐
   │ requestAnimationFrame│ ← returns at once │ requestAnimationFrame│
   ├──────────────────────┤                   ├──────────────────────┤
   │ gameLoop             │                   │ gameLoop             │
   └──────────────────────┘                   └──────────────────────┘
            │                                          │
            ▼  gameLoop finishes                       ▼  gameLoop finishes
   ┌──────────────────────┐                   ┌──────────────────────┐
   │      (empty)         │  browser's turn   │      (empty)         │  browser's turn
   └──────────────────────┘                   └──────────────────────┘
```

Between frames the stack is completely **empty**. Each frame starts fresh, with just one `gameLoop` on the stack. The game can run for hours and the stack never grows.

The browser keeps a list of functions waiting to be called, and runs them when it's their turn. This system is called the **event loop**, and it's how *all* JavaScript in a browser waits for things: animation frames, timers, clicks and key presses. You'll use it again in Chapter 5 for the keyboard.

---

## 4.9 Speed, distance and time

### Speed is "pixels per frame"

`starSpeed = 2` means the star moves **2 pixels every frame**. So:

| Frames | Distance fallen |
|---|---|
| 1 | 2 px |
| 60 (≈ 1 second at 60 Hz) | 120 px |
| 320 (≈ 5.3 seconds) | 640 px (the full canvas height) |

The general rule is **distance = speed × number of frames**.

### A hidden problem: frame rate

Because speed is measured *per frame*, the game runs at different real-world speeds on different screens. On a 120 Hz screen, the loop runs twice as often, so the star falls **twice as fast**. If your Mac has a ProMotion display, you may notice this.

The professional fix is to measure speed in **pixels per second** and work out how much time has passed since the last frame. That's called **frame-rate independence**, and we'll add it in Chapter 10 when we polish the game. For now, per-frame speed keeps the code simple, and simple is the right choice while learning.

> ✋ **Checkpoint 4.9:** The rock moves 4 pixels per frame. On a 60 Hz screen, how long does it take to fall the full 640 pixels?
> <details><summary>Answer</summary>640 ÷ 4 = 160 frames. 160 ÷ 60 ≈ 2.7 seconds.</details>

---

## 4.10 The remainder operator `%` and wrap-around

### The problem

Without Task 5, the star falls off the bottom and keeps going: `starY` becomes 700, 1000, 5000... The star is still falling, just off-screen forever. We want it to reappear at the top.

### What `%` does

`a % b` divides `a` by `b` and gives back the **remainder**: what's left over after taking out as many whole `b`s as possible. It's often called **modulo** or **mod**.

| Expression | Working | Result |
|---|---|---|
| `7 % 3` | 7 = 3 × 2, remainder **1** | `1` |
| `10 % 5` | 10 = 5 × 2, remainder **0** | `0` |
| `4 % 5` | 4 is less than 5: no whole 5s fit | `4` |
| `642 % 640` | 642 = 640 × 1, remainder **2** | `2` |

### Why it makes things wrap

The key fact: **`a % b` is always between 0 and b − 1** (for positive numbers). So `starY % 640` can never be 640 or more. The moment `starY` reaches the bottom, the remainder drops back to near 0, which is the top:

```
 starY + speed:  634   636   638   640   642   644 ...
 % 640:          634   636   638     0     2     4 ...
                                    ▲
                           wraps back to the top
```

You already use this maths every day: a **clock**. After 12 o'clock comes 1, not 13. That's arithmetic "mod 12": 13 % 12 = 1. Programmers call this **modular arithmetic** or **wrap-around**. It's used for anything that cycles: clocks, days of the week, looping music, and objects that leave one side of the screen and come back on the other.

### Reading the full line

```js
starY = (starY + starSpeed) % canvas.height;
```

1. Brackets first (section 1.7): `starY + starSpeed` → the new position.
2. `% canvas.height` → wrap it to between 0 and 639.
3. Store the result back in `starY` (section 2.4).

The brackets matter. Without them, `%` would happen first (it has the same priority as `*` and `/`), giving `starY + (starSpeed % 640)`, which is just `starY + 2`, and the star wouldn't wrap.

Using `canvas.height` instead of typing `640` is the same idea as `centerX` (section 3.11): if the canvas size changes, the code stays correct.

> ✋ **Checkpoint 4.10:** What is `25 % 7`? What day of the week is it 10 days after a Monday? (Use `% 7`.)
> <details><summary>Answer</summary><code>25 % 7</code> = 4 (7 × 3 = 21, remainder 4). Monday is day 0, so day 10 % 7 = 3, which is Thursday.</details>

---

## 4.11 How the pieces work together

### Trace 1: the first few frames

Here is a trace table (section 2.10) of the finished program over time. The rock has speed 4; the star has speed 2.

| When | What runs | `starY` | `rockY` | What you see |
|---|---|---|---|---|
| File runs | `let starY = 0; ... let rockY = 0;` | 0 | 0 | — |
| File runs | `draw();` (Task 2) | 0 | 0 | Star and rock half-visible at the top |
| File runs | `requestAnimationFrame(gameLoop);` | 0 | 0 | (frame 1 is booked; the file finishes) |
| Frame 1 | `update()` | **2** | **4** | |
| Frame 1 | `draw()` | 2 | 4 | Both slightly lower |
| Frame 1 | `requestAnimationFrame(gameLoop)` | 2 | 4 | (frame 2 is booked) |
| Frame 2 | `update()`, `draw()`, book frame 3 | **4** | **8** | Lower again |
| ... | ... | ... | ... | ... |
| Frame 160 | `update()`: rock `(636 + 4) % 640` | 320 | **0** | Rock wraps to the top |
| Frame 320 | `update()`: star `(638 + 2) % 640` | **0** | 0 | Star wraps to the top |

Notice three things:

1. **The whole file runs once, top to bottom** (section 1.4), and finishes. After that, only `gameLoop` runs, once per frame, called by the browser.
2. **`update` always runs before `draw`.** So each frame shows the *new* positions.
3. **Variables keep their values between frames.** That's why they're declared *outside* any function, with global scope (section 3.9). If `starY` were declared inside `update`, it would be created fresh, as 0, on every call, and the star would never move.

### Trace 2: adding the rock touched three places

Task 6 is the pattern for adding *anything* that moves:

| Place | Role | What you added |
|---|---|---|
| State (top of file) | **Memory**: where is it? | `let rockY = 0;` |
| `update()` | **Rules**: how does it move? | `rockY = (rockY + 4) % canvas.height;` |
| `draw()` | **Picture**: what does it look like? | `drawRock(120, rockY, 20);` |

You didn't change `gameLoop` at all. It just keeps calling `update` and `draw`, which now do a bit more. This is what good structure buys you: new features slot into the right place without disturbing everything else.

### Trace 3: why `let rockY` must be near the top

The file runs top to bottom, and Task 2's `draw();` line runs straight away, **before** the game loop starts. Since `draw` now uses `rockY`, `rockY` must already exist when that line runs. If you declared it at the bottom of the file, you'd get:

```
ReferenceError: Cannot access 'rockY' before initialization
```

(section 2.7). Rule: **declare state variables at the top, above any code that uses them.**

---

## Key terms

| Term | Definition |
|---|---|
| **Frame** | One complete still picture of the game. |
| **Frame rate (fps)** | How many frames are shown per second. |
| **Refresh rate (Hz)** | How many times per second the screen redraws itself. |
| **Immediate mode** | A drawing system (like canvas) that only remembers pixels, so you redraw everything yourself. |
| **Retained mode** | A drawing system (like HTML) that remembers objects and redraws them for you. |
| **State** | The set of values that completely describes the game at one moment. |
| **Model / view** | The game's data / the drawing of that data. |
| **Tick** | One step forward in the game's time: one call to `update`. |
| **Separation of concerns** | Giving each part of a program one job. |
| **Game loop** | The repeating cycle of update → draw → wait for the next frame. |
| **Thread** | A single line of work. The browser runs your code and the page on one thread. |
| **Callback** | A function you pass to someone else, for them to call later. |
| **`requestAnimationFrame`** | Asks the browser to call a function once, before the next screen refresh. |
| **Recursion** | A function calling itself. |
| **Stack overflow** | A crash caused by too many unfinished calls on the call stack. |
| **Event loop** | The browser's system for running waiting functions (frames, timers, key presses) when it's their turn. |
| **Remainder / modulo (`%`)** | What's left over after division. `a % b` is always 0 to b − 1 for positive numbers. |
| **Wrap-around / modular arithmetic** | Values that cycle back to the start, like a clock. |
| **Frame-rate independence** | Moving things by time passed rather than by frames, so speed is the same on every screen. |

---

## Review questions

1. How does a screen show movement, if it can only show still pictures?
2. Why can't you just tell the canvas to "move the star down"?
3. What does "the variables are the game" mean?
4. What is `update` responsible for, and what is `draw` responsible for? Why must `draw` never change the state?
5. Why would a "repeat forever" loop freeze the page?
6. What's the difference between `requestAnimationFrame(gameLoop)` and `requestAnimationFrame(gameLoop())`?
7. Why doesn't the correct game loop overflow the call stack, even after hours?
8. What does `(638 + 2) % 640` evaluate to, and what does that mean for the star?
9. Why must `starY` be declared outside of `update`?
10. List the three places you change to add a new moving object.

<details>
<summary>Check your answers</summary>

1. It shows a sequence of slightly different still pictures (frames) very quickly, and the brain blends them into motion.
2. The canvas only stores pixels. It has no idea a star exists, so the only way to "move" it is to repaint the scene with the star somewhere else.
3. The game's true condition is stored in variables (its state). The picture is just drawn from those numbers each frame.
4. `update` changes the state (the rules); `draw` paints the state (the picture). If `draw` changed state, the game's behaviour would depend on how often it's drawn.
5. The browser runs your code and the page on one thread. A never-ending loop never gives the browser a turn to paint the screen or handle input.
6. The first passes the function for the browser to call later (a callback). The second calls it immediately, which calls itself again and again until the stack overflows.
7. `gameLoop` doesn't call itself. It asks the browser to call it later, then finishes, so the stack is empty between frames.
8. `0`. The star has reached the bottom and wraps back to the top.
9. Variables declared inside a function are created fresh on every call. `starY` must keep its value between frames, so it lives outside, in global scope.
10. Memory (a state variable at the top), rules (a line in `update`), picture (a line in `draw`).

</details>

---

## Your tasks

All six are in `script.js`, marked with ✏️. Each one shows you exactly what to type and where. **Tasks 5 and 6 change code you wrote earlier**, and tell you exactly which line to find. Below each task there's a 🔍 **How** / 💡 **Why** note that points to the matching section of this chapter. Read those *after* you get the ✅.

## 🧪 Experiments

Do these **after** all 6 tasks have ticks. Make one change, save, refresh, see what happens, then undo it (`Cmd + Z`) before trying the next. Use the section numbers to explain each result.

1. **Change the speed** (section 4.9). Change `const starSpeed = 2;` to `const starSpeed = 8;`. How long does the star take to fall now?
2. **Forget to clear** (section 4.3). In `draw()`, put `//` in front of `drawSky();` to switch it off. What do you see, and why? Switch it back on.
3. **Draw before you update** (section 4.11). In `gameLoop()`, swap the order so `draw();` comes before `update();`. Can you see any difference? (It's tiny: each frame now shows the *previous* positions. In a fast action game, that one-frame delay can matter.)
4. **The bracket bug** (sections 4.7 and 4.8). Inside your `gameLoop` function (Task 4), change the line `requestAnimationFrame(gameLoop);` to `requestAnimationFrame(gameLoop());`. Save, refresh, and read the red error in the console. What is a "maximum call stack"? Change it back.
5. **Wrap a different way** (section 4.10). In `update()`, change `% canvas.height` to `% 300` for the star. Where does it wrap now, and why?

---

## Summary

- Animation is a fast series of still **frames**. Games aim for one frame per screen refresh, usually 60 per second.
- The canvas only remembers pixels (**immediate mode**), so every frame **clears** the screen and **redraws everything**.
- The game's **state** lives in variables. *The variables are the game; the picture is just a drawing of them.* Moving something means changing a number.
- **`update`** changes the state (rules). **`draw`** paints the state (picture) and never changes it. This is **separation of concerns**.
- A never-ending loop would freeze the page, because the browser runs everything on one **thread**. Instead, each frame **hands control back** and asks to be called again.
- **`requestAnimationFrame(gameLoop)`** passes `gameLoop` as a **callback**. Without brackets it's passed; with brackets it's called immediately, causing a **stack overflow**.
- The stack is empty between frames, so the game loop can run forever. The browser's **event loop** schedules each call.
- Speed is **pixels per frame**, so faster screens run faster (fixed in Chapter 10).
- **`%`** gives the remainder, which makes values **wrap around** like a clock.
- To add something that moves: **memory, rules, picture**.

---

## Further reading

| Topic | Where to read more |
|---|---|
| The game loop: why games are built this way | *Game Programming Patterns* (Robert Nystrom), chapter "Game Loop". Free at gameprogrammingpatterns.com. One of the most respected books on game architecture, and very readable. |
| Separating update from draw | *Game Programming Patterns*, chapter "Update Method". |
| `requestAnimationFrame` and animation | *Eloquent JavaScript* (Marijn Haverbeke), Chapter 14: "The Document Object Model", section on animation. Free at eloquentjavascript.net. |
| A complete browser game built around a game loop | *Eloquent JavaScript*, Chapter 16: "Project: A Platform Game". A great thing to read once you finish this course. |
| Callbacks and the event loop | *Eloquent JavaScript*, Chapter 11: "Asynchronous Programming" (advanced; skim it for now). |
| Official reference | *MDN Web Docs* (developer.mozilla.org): search "requestAnimationFrame", "remainder operator", and the article "Anatomy of a video game". |

**Next, Chapter 5: Controls.** You'll learn to make decisions with `if`, and to react to the keyboard, so you can finally steer the ship.
