# Chapter 3 · Drawing & Functions

> **In this chapter** the game appears on screen for the first time. You'll learn how a computer screen actually makes a picture, how JavaScript reaches into the web page to draw on it, and how to write your own functions.
> **Time:** about 60 minutes of reading, plus 35 minutes for the tasks. This is the longest chapter so far, and the most important. Take a break halfway (after section 3.8) if you need to.

### Learning objectives

By the end of this chapter you should be able to:

1. Explain how a screen builds a picture from **pixels**, and how a colour is stored as numbers.
2. Explain *why* the top-left corner is (0, 0) and why y increases *downwards*.
3. Describe **objects**, **properties** and **methods**, and read code like `ctx.fillRect(...)`.
4. Explain how JavaScript finds the canvas on the page, and what `ctx` is.
5. Explain why `fillRect` is positioned by its top-left corner but `arc` is positioned by its centre.
6. Write a function with **parameters**, call it with **arguments**, and explain what happens during the call.
7. Write a function that **returns** a value, and trace a **nested call** like `drawShip(centerX(50), 590)`.

---

## How to use this chapter

1. **Read sections 3.1 to 3.12.** Answer each ✋ **Checkpoint** in your head as you go. Don't type anything yet.
2. **In Chrome:** open this lesson's page and open the console (`Cmd + Option + J`). You'll see a dark canvas with one gold star:
   ```
   lessons/03-drawing-and-functions/index.html   (drag this file into Chrome)
   ```
3. **In VS Code:** open `lessons/03-drawing-and-functions/script.js`.
4. **Do the tasks.** Each shows you exactly what to type, between `👇 TYPE BELOW` and `👆 TYPE ABOVE`. Task 4 also asks you to go back and change one line in Task 2.
5. After each task: **Save** (`Cmd + S`) → **Chrome** → **Refresh** (`Cmd + R`). Look for the ✅, and look at the canvas.
6. Answer the **Review questions** at the end.

---

## 3.1 Overview: the tools used in this lesson

This chapter uses more tools than the last two put together. Don't try to memorise this table. Read it once to see the shape of the chapter, then come back to it as a reference.

**Tools the browser gives you:**

| Tool | What it looks like | What it does | Section |
|---|---|---|---|
| **`document`** | `document` | An object representing the whole web page. | 3.5 |
| **`getElementById`** | `document.getElementById("game")` | A method that finds one element on the page by its `id`, and gives it back. | 3.5 |
| **`getContext`** | `canvas.getContext("2d")` | A method that gives back the canvas's 2D **drawing context**: the object with all the drawing tools. We store it in `ctx`. | 3.6 |
| **`canvas.width` / `.height`** | `canvas.width` | Properties holding the canvas's size in pixels (480 and 640). | 3.4 |
| **`ctx.fillStyle`** | `ctx.fillStyle = "gold";` | A property: the colour that the next fill will use. | 3.6 |
| **`ctx.fillRect`** | `ctx.fillRect(x, y, w, h);` | Paints a filled rectangle. | 3.7 |
| **`ctx.beginPath`** | `ctx.beginPath();` | Starts a new, empty shape outline (a **path**). | 3.8 |
| **`ctx.arc`** | `ctx.arc(x, y, r, start, end);` | Adds a circle (or part of one) to the current path. | 3.8 |
| **`ctx.fill`** | `ctx.fill();` | Paints the inside of the current path. | 3.8 |
| **`Math.PI`** | `Math.PI * 2` | The number π (3.14159...), stored in the built-in `Math` object. | 3.8 |

**Tools for building your own functions:**

| Tool | What it looks like | What it does | Section |
|---|---|---|---|
| **`function`** | `function drawShip(x, y) { ... }` | Declares (creates) a new function. | 3.9 |
| **Parameters** | `(x, y)` in the declaration | Named inputs the function expects. | 3.9 |
| **Arguments** | `(215, 590)` in the call | The actual values given to a function when it's called. | 3.9 |
| **`return`** | `return (canvas.width - width) / 2;` | Ends the function and hands a value back to the caller. | 3.11 |

### How they fit together

There's a chain of objects here, and each one leads to the next:

```
 document ──getElementById("game")──▶ canvas ──getContext("2d")──▶ ctx ──▶ fillStyle, fillRect,
 (the page)                          (one element)                (drawing tools)  beginPath, arc, fill
```

You start from the page, find the canvas on it, get the canvas's drawing toolkit, and then use those tools. Your own functions (`drawStar`, `drawShip`, `drawRock`) are wrappers: each one bundles several `ctx` tool calls under one meaningful name. `centerX` is different: it doesn't draw, it calculates a number that other code uses.

---

## 3.2 How a screen makes a picture

### Pixels

Look very closely at any screen and you'll find it's a grid of tiny squares of light. Each square is a **pixel** (short for *picture element*). Each pixel can show one colour at a time. Every image you've ever seen on a screen, including this text, is just millions of pixels, each set to the right colour.

The `<canvas>` on the lesson page is a grid of **480 × 640 = 307,200 pixels**. Drawing on it means setting the colour of some of those pixels.

### How a colour becomes numbers

Each pixel on your screen is really three tiny lights, one **red**, one **green** and one **blue**. By setting how bright each one is, the screen can mix almost any colour, the same way stage lights mix. This is called the **RGB colour model**.

Each brightness is stored as a number from **0** (off) to **255** (full). Why 255? Because that's the largest number that fits in one **byte** (8 bits: `11111111` in binary = 255, see section 1.6). One byte per colour channel is enough for the eye to see smooth colour, and bytes are what memory is made of.

| Colour | Red | Green | Blue |
|---|---|---|---|
| Black | 0 | 0 | 0 |
| White | 255 | 255 | 255 |
| Pure red | 255 | 0 | 0 |
| `"gold"` | 255 | 215 | 0 |
| `"deepskyblue"` | 0 | 191 | 255 |
| `"gray"` | 128 | 128 | 128 |

Colour names like `"gold"` are just friendly labels the browser translates into these numbers.

### Hex colour codes

The night-sky colour in `script.js` is written `"#0b1026"`. This is a **hex code**: the three numbers written in **hexadecimal** (base 16), two digits each.

```
  # 0b 10 26
     │  │  └── blue  = 26 in hex = 38
     │  └───── green = 10 in hex = 16
     └──────── red   = 0b in hex = 11
```

Hexadecimal uses sixteen digits: `0–9` then `a–f` (a = 10 ... f = 15). Two hex digits can count from `00` to `ff`, which is exactly 0 to 255: one byte. That's why programmers like hex for colours: **each pair of digits is exactly one byte**. So `#0b1026` is red 11, green 16, blue 38: a very dark blue.

> ✋ **Checkpoint 3.2:** What colour is `#ff0000`?
> <details><summary>Answer</summary>Red 255, green 0, blue 0: pure bright red.</details>

---

## 3.3 The coordinate system: why (0, 0) is the top-left

### Coordinates

To draw at a particular pixel, you need a way to name it. The canvas uses **coordinates**: a pair of numbers `(x, y)`.

- **x** = how many pixels **across from the left edge**.
- **y** = how many pixels **down from the top edge**.

```
 (0,0) ─────────── x increases → ──────────── (479,0)
   │
   │        • (100, 80)
   y
 increases
   ↓                  • (240, 320)  ← the middle
   │
 (0,639)                                    (479,639)
```

Two things here are different from the graphs you drew in school maths: **(0, 0) is the top-left** (not the bottom-left), and **y increases going down** (not up). Here's why.

### Reason 1: screens were drawn like reading a page

Early computer screens were **cathode-ray tubes** (CRTs), the deep, heavy TVs and monitors from before flat screens. Inside, a beam of electrons swept across the glass to make it glow. The beam started at the **top-left**, swept **left to right** along one row, jumped back to the left, moved **down** one row, and repeated, all the way to the bottom. Then it started again at the top-left, many times a second. This is called **raster scanning**, and it's the same order you read a page of English text.

So the very first pixel drawn was the top-left one. It was natural to call it pixel 0, and to number rows from the top: row 0, row 1, row 2... going **down**. Flat screens don't use a beam, but they still send pixel data in the same order, and the convention stuck.

### Reason 2: it matches how the picture is stored in memory

The canvas stores its pixels in memory (section 2.2) as one long list, in that same raster order: all of row 0 left to right, then all of row 1, and so on. Each pixel takes 4 bytes (red, green, blue, plus a fourth for transparency, called *alpha*).

```
 Memory: [ row 0: px0 px1 px2 ... px479 ][ row 1: px0 px1 ... px479 ][ row 2: ... ] ...
          ▲
          (0, 0) is the very first pixel in memory
```

This makes finding any pixel a simple sum: the pixel at `(x, y)` is at position `y × 480 + x` in the list. Row number `y` tells you how many full rows to skip; `x` tells you how far along that row to go. With (0, 0) at the top-left, there's no subtraction and nothing to flip. The coordinates *are* the memory layout.

### It's a convention, not a law of nature

Not every system does this. Maths graphs, PDF documents and some 3D graphics systems put (0, 0) at the bottom-left with y going up. Each choice suits its purpose. For screens, top-left with y going down matches both the hardware history and the memory layout, which is why almost every screen-drawing system works this way, including HTML pages, phone apps and the canvas.

> **What this means for your game:** moving a star **down** the screen means making its y **bigger**. Moving the ship **right** means making its x **bigger**.

> ✋ **Checkpoint 3.3:** A star is at (100, 50). It moves to (100, 60). Did it move up or down?
> <details><summary>Answer</summary>Down. y got bigger, and y increases downwards.</details>

---

## 3.4 Objects, properties and methods

Chapter 1 described an **object** as a named bundle of related tools (section 1.5). Now we need a more precise definition, because this chapter uses several objects.

An **object** is a bundle of related data and actions, grouped under one name. Its parts come in two kinds:

| Part | What it is | How you use it | Example |
|---|---|---|---|
| **Property** | A named *value* stored inside the object. Like a variable that belongs to the object. | Read it: `canvas.width` <br> Change it: `ctx.fillStyle = "gold"` | `canvas.width` is 480 |
| **Method** | A *function* stored inside the object. | Call it with `( )`: `ctx.fill()` | `ctx.fillRect(...)` |

The **dot** (section 1.5) reaches into an object to get one of its parts. The parentheses tell you which kind of part it is:

- `canvas.width` → **no parentheses** → a property (a value you read).
- `ctx.fill()` → **parentheses** → a method (an action you run).

So `console.log` from Chapter 1 was a **method**: a function belonging to the `console` object.

> **Why it's built this way:** Objects mirror the real world. A canvas *has* a width and height (properties) and *can do* things like give you a drawing context (methods). Grouping a thing's data and its actions together keeps related code in one place. This idea, called **object-oriented** design, is used in nearly every large program.

> ✋ **Checkpoint 3.4:** In `ctx.fillStyle = "gold"`, is `fillStyle` a property or a method? How can you tell?
> <details><summary>Answer</summary>A property. It has no parentheses, and a value is being stored in it with <code>=</code>.</details>

---

## 3.5 Connecting JavaScript to the page: the DOM

```js
const canvas = document.getElementById("game");
```

### The DOM

When Chrome loads `index.html`, it doesn't just display it. It builds a model of the page in memory, as a tree of objects: one object for every heading, paragraph, button and canvas. This model is called the **DOM** (*Document Object Model*). The browser gives you access to the whole tree through one object called **`document`**.

```
 document
  └── html
       ├── head
       └── body
            └── main
                 ├── h1  "Lesson 3 · Drawing & Functions"
                 ├── div  (the banner)
                 └── div  (the layout)
                      ├── canvas  id="game"   ◀── the one we want
                      └── section (the task list)
```

### Finding the canvas

In `index.html`, the canvas is written as:

```html
<canvas id="game" width="480" height="640"></canvas>
```

The `id="game"` part gives it a unique name. `document.getElementById("game")` is a method that searches the DOM tree for the element whose id is `"game"`, and **gives back** (returns) the object that represents it. We store that object in a `const` called `canvas`, so we can use it later.

This is the bridge between your two files: **HTML describes what's on the page; JavaScript finds it by `id` and controls it.**

> **What if it's not found?** If the id were misspelled (say `"gaem"`), `getElementById` would give back a special value called `null`, meaning "nothing". The next line would then try to use a property of nothing, and stop with a runtime error: `TypeError: Cannot read properties of null`. When you see that error, the first thing to check is the spelling of the id in both files.

---

## 3.6 The drawing context: a toolkit that remembers settings

```js
const ctx = canvas.getContext("2d");
```

### What a context is

The canvas object itself is just the grid of pixels. The **drawing tools** live in a separate object called a **rendering context**, which you get by calling the canvas's `getContext` method. The argument `"2d"` asks for the flat, two-dimensional toolkit. (Canvases can also give a `"webgl"` context for 3D graphics, which works completely differently. Keeping each toolkit in its own object means the canvas can support both.)

By convention, the 2D context is stored in a variable called **`ctx`** (short for *context*). You'll see that name in almost every canvas program on the internet.

### The context is a state machine

Look at how a colour is chosen:

```js
ctx.fillStyle = "gold";   // 1. set the colour
ctx.fillRect(0, 0, 50, 50);  // 2. paint a gold square
ctx.fillRect(60, 0, 50, 50); // 3. paint another gold square
```

`fillStyle` is a **property** of the context, and it stays set until you change it. Every fill after line 1 uses gold, until something sets `fillStyle` to a different colour. A system like this, which remembers **settings (state)** between commands, is called a **state machine**.

A good analogy is a painter: they dip the brush in a colour once, then paint several shapes with it. They don't re-choose the colour for every stroke.

> **Why it's built this way:** Real drawings use a lot of settings: fill colour, outline colour, line thickness, font, transparency and more. If every drawing command had to take *all* of them as arguments, a simple rectangle would need a dozen inputs. Remembering the current settings keeps each command short.
>
> **The catch:** settings leak. If a function forgets to set `fillStyle`, it uses whatever colour the *previous* code left behind. That's why every drawing function in this lesson sets its own colour first. (See section 3.12.)

---

## 3.7 Drawing rectangles: `fillRect`, and why it starts at the top-left

```js
ctx.fillRect(x, y, width, height);
```

`fillRect` paints a solid rectangle in the current `fillStyle`. It takes four arguments, **in this order**:

| Position | Parameter | Meaning |
|---|---|---|
| 1st | `x` | x coordinate of the rectangle's **top-left** corner |
| 2nd | `y` | y coordinate of the rectangle's **top-left** corner |
| 3rd | `width` | how far it extends to the **right** of x |
| 4th | `height` | how far it extends **down** from y |

So `ctx.fillRect(215, 590, 50, 20)` paints every pixel from x = 215 to x = 264 and from y = 590 to y = 609:

```
  x=215                 x=265
    ┌─────────────────────┐  y=590
    │                     │
    └─────────────────────┘  y=610
    ▲
    (215, 590) = the top-left corner you gave
```

### Why the top-left corner, and not the centre or another corner?

There are four good reasons, and they all come from sections 3.2 and 3.3.

**1. It matches the coordinate system.** The canvas's own origin, (0, 0), is its top-left corner. A rectangle positioned by its top-left corner follows the same rule as the canvas itself. So `ctx.fillRect(0, 0, canvas.width, canvas.height)` fills *exactly* the whole canvas. That's the first drawing line in your `script.js`, the night sky.

**2. It matches the order pixels are stored and drawn.** To fill a rectangle, the computer has to set the colour of every pixel inside it. The fastest way is to go through memory in the order the pixels are stored (section 3.3): start at the top-left pixel of the rectangle, fill one row left to right, move down one row, repeat. In plain steps:

```
 for each row, from y down to (y + height):
     for each column, from x across to (x + width):
         set this pixel to the fill colour
```

The top-left corner is exactly where that process *starts*. Width and height then tell it how far to go in each direction. It's the same order as raster scanning, and the same order you read a page.

**3. The maths is just addition.** With the top-left as the anchor, the other edges are `x + width` and `y + height`: no division needed. If rectangles were positioned by their centre, every edge would need `width ÷ 2`, and an odd width like 51 would put an edge on half a pixel, which a screen can't show.

**4. It matches the rest of the screen world.** Text, images, buttons and boxes on web pages are all laid out from their top-left corners too. One rule everywhere means fewer surprises.

As with the coordinate system, this is a **design decision**, not a law of physics. The canvas was designed by Apple in 2004 and follows the same convention as most screen-drawing systems before it. But as the four reasons show, it's a well-motivated decision, not an arbitrary one.

> ✋ **Checkpoint 3.7:** You want a 100 × 100 square in the exact bottom-right corner of the 480 × 640 canvas. What arguments do you give `fillRect`?
> <details><summary>Answer</summary><code>ctx.fillRect(380, 540, 100, 100)</code>. The top-left corner must be 100 pixels left of the right edge (480 − 100) and 100 pixels above the bottom edge (640 − 100).</details>

---

## 3.8 Drawing circles: paths, `arc`, and why circles use their centre

Rectangles get their own one-step command because they're so common. Every other shape uses a two-stage process: **first describe the outline, then paint it.**

```js
ctx.beginPath();                    // 1. start a new, empty outline
ctx.arc(x, y, 8, 0, Math.PI * 2);   // 2. add a circle to the outline
ctx.fill();                         // 3. paint inside the outline
```

### Stage 1: paths (describing the shape)

A **path** is an invisible outline: a description of a shape made of lines and curves. It's like sketching the shape lightly in pencil. Nothing is painted yet; the context just remembers the outline.

- **`beginPath()`** throws away any old outline and starts a fresh, empty one.
- **`arc(...)`** adds a curve to the current outline.

### Stage 2: filling (painting the pixels)

**`fill()`** looks at the current outline and colours in every pixel inside it, using the current `fillStyle`. Turning a mathematical description of a shape into actual coloured pixels is called **rasterising** (from *raster*, the grid of pixels, section 3.3).

### Why `beginPath()` matters

The path isn't cleared automatically after `fill()`. If you skipped `beginPath()`, the second star's circle would be *added to* the first star's outline, and `fill()` would repaint both. By the hundredth star, every `fill()` would repaint a hundred circles. `beginPath()` says "this is a new shape."

### The arguments of `arc`

```js
ctx.arc(x, y, radius, startAngle, endAngle);
```

| Argument | Meaning in `drawStar` |
|---|---|
| `x`, `y` | The **centre** of the circle |
| `radius` | Distance from the centre to the edge: 8 pixels |
| `startAngle` | Where to start drawing the curve: 0 |
| `endAngle` | Where to stop: `Math.PI * 2`, a full circle |

### Why circles use their centre, when rectangles use a corner

Because of what a circle *is*. Mathematically, a circle is defined as **every point at the same distance (the radius) from one central point**. The centre and radius are the two facts that completely describe a circle. A circle has no corners, so "top-left" doesn't mean anything for it.

(You could draw an invisible square around the circle and use *that* square's top-left corner, but then you'd have to add the radius to find the centre every time. Using the centre directly is simpler.)

So the two methods follow different rules, and each rule matches the shape's own natural description:

| Method | Anchor point | Size given as |
|---|---|---|
| `fillRect(x, y, w, h)` | top-left corner | width and height |
| `arc(x, y, r, ...)` | centre | radius |

This is exactly the kind of detail professionals look up rather than memorise. The reference for every canvas method is on **MDN** (developer.mozilla.org).

### Why angles are `0` to `Math.PI * 2`: radians

You probably learned to measure angles in **degrees**, where a full turn is 360°. The canvas (like almost all programming tools) measures angles in **radians** instead.

One **radian** is the angle you get when you walk along the edge of a circle for a distance equal to its radius. How many radius-lengths fit around the whole circle? The distance around a circle (its circumference) is 2 × π × radius, so the answer is **2π**, about 6.28. That's why a full circle is `Math.PI * 2`.

```
 Degrees:   0°     90°       180°      270°      360°
 Radians:   0     π/2         π       3π/2       2π  (= Math.PI * 2)
```

`Math` is an object built into JavaScript that holds mathematical tools, and `Math.PI` is a property storing π to about 16 digits (3.141592653589793).

> **Why radians:** 360 is a number humans chose long ago (it divides evenly in lots of ways). Radians come from the circle itself, which makes the formulas inside the computer's maths simpler and faster. Almost every programming language uses them.

> ✋ **Checkpoint 3.8:** What would `ctx.arc(100, 100, 20, 0, Math.PI)` draw?
> <details><summary>Answer</summary>Half a circle: π radians is 180°. It's centred at (100, 100) with radius 20.</details>

*This is a good place to take a break.*

---

## 3.9 Writing your own functions

In Chapter 1 you **called** a function somebody else wrote (`console.log`). Now you'll **write** them. A function you write works exactly the same way as a built-in one.

### Why write functions?

Drawing one star takes four lines. Without functions, 50 stars would be 200 lines, almost all identical. If you then decided stars should be white, you'd have to change 50 lines and hope you didn't miss one.

A function solves this. You write the four lines **once**, give them a name, and then each star is **one line**. Changing how stars look means changing **one** place. This principle has a name you'll hear often: **DRY**, *Don't Repeat Yourself*.

Functions also give you **abstraction** (section 1.5). Once `drawShip` exists, the rest of your program can say "draw the ship here" without caring *how* a ship is drawn.

### Anatomy of a function declaration

```js
function drawStar(x, y) {
  ctx.fillStyle = "gold";
  ctx.beginPath();
  ctx.arc(x, y, 8, 0, Math.PI * 2);
  ctx.fill();
}
```

| Piece | Name | Job |
|---|---|---|
| `function` | keyword | "I'm declaring a new function." |
| `drawStar` | function name | What you'll call it by. Use a **verb**: functions *do* things. |
| `(x, y)` | **parameter list** | Names for the inputs this function expects. |
| `{ ... }` | **function body** | The instructions to run each time the function is called. |

**Declaring a function does not run it.** When the engine reaches this declaration, it just stores the recipe under the name `drawStar`. Nothing is drawn until the function is **called**.

### Parameters and arguments

These two words are often confused, so here is the difference:

- **Parameters** are the *names* in the declaration: `x` and `y` in `function drawStar(x, y)`. They're placeholders.
- **Arguments** are the *actual values* you pass in a call: `100` and `80` in `drawStar(100, 80)`.

When the function is called, each parameter is set to the matching argument, **by position**: the 1st argument goes into the 1st parameter, the 2nd into the 2nd, and so on.

```
 declaration:   function drawStar(  x  ,  y  )
                                    ▲     ▲
 call:                   drawStar( 100 ,  80 )
```

Because they're matched by position, **order matters**: `drawStar(80, 100)` draws in a different place from `drawStar(100, 80)`.

### Parameters are local variables

Inside the function body, a parameter behaves exactly like a variable (Chapter 2) that was created at the start of the call and holds the argument's value. But it **only exists inside that function**, and only while the function is running. Outside the function, `x` means nothing.

The region of code where a name exists is called its **scope**. Parameters (and any variables declared inside the function) have **local scope**: they're private to the function. Variables declared outside any function, like `canvas` and `ctx`, have **global scope**: every function can see them. That's how `drawStar` can use `ctx` without it being passed in.

> **Why it's built this way:** Local scope means each function's inputs are private. Your `drawRock` can have a parameter called `size`, and some other function can have a *different* `size`, and they'll never interfere with each other. In big programs with thousands of functions, that's essential.

> ✋ **Checkpoint 3.9:** In `function drawRock(x, y, size)` and the call `drawRock(350, 330, 25)`, what's the value of `size` while the function runs? Can you use `size` on the last line of the file?
> <details><summary>Answer</summary><code>25</code>, because it's the 3rd argument. No: <code>size</code> is local to <code>drawRock</code>, so outside the function it doesn't exist and you'd get a <code>ReferenceError</code>.</details>

---

## 3.10 What actually happens during a function call

When the engine reaches a function call, it has to leave its place in your code, run the function, and then come back to exactly where it was. To manage this it uses a structure called the **call stack**: a list of "where I was" bookmarks.

Here's the full sequence for `drawStar(100, 80);`:

1. **Evaluate the arguments** (section 1.7): `100` and `80`.
2. **Push a bookmark** onto the call stack: "When this call finishes, come back here."
3. **Create the local variables**: `x = 100`, `y = 80`.
4. **Run the body**, statement by statement, top to bottom. Each `ctx` method it calls also goes through steps 1–6, briefly adding its own bookmark on top.
5. **Throw away the local variables.** `x` and `y` no longer exist.
6. **Pop the bookmark** off the stack and carry on from the line after the call.

```
 Call stack while drawStar is running its arc line:

   ┌────────────────────────┐
   │ ctx.arc   (running)    │  ← top: what's happening right now
   ├────────────────────────┤
   │ drawStar  (x=100,y=80) │  ← waiting for arc to finish
   ├────────────────────────┤
   │ main script            │  ← waiting for drawStar to finish
   └────────────────────────┘
```

It's called a *stack* because, like a stack of plates, you only ever add to or take from the top. The most recent call always finishes first.

**Hoisting:** you may notice that you can call a function on a line *above* its declaration, and it still works. That's because, during parsing (section 1.9), the engine collects every `function` declaration in the file before running anything. This is called **hoisting**: declarations are "lifted" to the top. It only applies to `function` declarations; `let` and `const` variables are not usable before their line (section 2.7).

> **Why it's built this way:** The call stack is what lets functions call other functions (which call other functions...) and always find their way back. When an error happens inside a function, Chrome's console shows you the stack, so you can see the chain of calls that led to it.

---

## 3.11 Returning values

### Two kinds of function

Some functions **do** something: `drawStar` changes pixels on the canvas. Others **calculate** something and hand the answer back. `centerX` is the second kind:

```js
function centerX(width) {
  return (canvas.width - width) / 2;
}
```

**`return`** does two things:

1. It **ends the function immediately**. Any lines after it in the body are skipped.
2. It **hands a value back** to whoever called the function. That value is called the **return value**.

### The call is replaced by its answer

The key idea: **when a function returns, the call expression itself turns into the return value.** So once `centerX(50)` finishes, it's as if you had typed `215` in its place. This means a function call can go anywhere a value can go: in a variable, in a calculation, or as an argument to another function.

```js
const shipX = centerX(50);    // shipX becomes 215
console.log(centerX(100));    // prints 190
```

### No `return` means `undefined`

A function without `return` still gives back a value: a special one called **`undefined`**, meaning "no value". `drawStar` returns `undefined`, which is fine because nobody uses its result. But if you forgot `return` in `centerX`, then `drawShip(centerX(50), 590)` would become `drawShip(undefined, 590)`. `fillRect` can't paint at position "undefined", so it would silently paint nothing. No error, just a missing ship: a **logic error** (section 1.9).

> **Why it's built this way:** Separating *calculating* from *doing* makes code reusable. `centerX` doesn't care what you're centring. It works for the ship, a "GAME OVER" box, or the title text. A function that only calculates is also easy to test: give it an input, check the output.

> ✋ **Checkpoint 3.11:** What does `centerX(480)` return? What does that tell you about a thing as wide as the canvas?
> <details><summary>Answer</summary><code>0</code>, because (480 − 480) ÷ 2 = 0. Something as wide as the canvas must start at the left edge to be centred.</details>

---

## 3.12 How the pieces work together

### Trace 1: the nested call `drawShip(centerX(50), 590)`

This one line uses almost everything in the chapter. The engine works it out **inside-out**, like brackets in maths, because arguments are always evaluated before the call (section 1.7):

| Step | What happens | Call stack (top first) |
|---|---|---|
| 1 | Engine meets `drawShip(...)`. Before calling it, it must evaluate its arguments. | main |
| 2 | First argument is `centerX(50)`, itself a call. Push bookmark; `width = 50`. | centerX → main |
| 3 | Evaluate `(canvas.width - width) / 2`: reads global `canvas.width` (480) and local `width` (50) → (480 − 50) / 2 = **215**. | centerX → main |
| 4 | `return 215`. `centerX`'s local variables are discarded; pop bookmark. The call `centerX(50)` is now just **215**. | main |
| 5 | Second argument `590` is already a value. The line is now effectively `drawShip(215, 590)`. | main |
| 6 | Call `drawShip`. Push bookmark; `x = 215`, `y = 590`. | drawShip → main |
| 7 | `ctx.fillStyle = "deepskyblue"`: the context now remembers blue. | drawShip → main |
| 8 | `ctx.fillRect(215, 590, 50, 20)`: paints pixels from (215, 590) to (264, 609) in blue. | fillRect → drawShip → main |
| 9 | Body finished. No `return`, so it returns `undefined` (unused). Pop bookmark. | main |

Data flowed **up** out of `centerX` as a return value, and **down** into `drawShip` as an argument. That's how functions communicate: **arguments go in, return values come out.**

### Trace 2: how drawing functions share the context

All your drawing functions use the **same** global `ctx`, and the context remembers its settings (section 3.6). Follow the colour setting through your whole script:

| Line(s) | `ctx.fillStyle` after | What's painted |
|---|---|---|
| Night sky | `"#0b1026"` | Whole canvas dark blue |
| Each `drawStar(...)` | `"gold"` | A gold circle |
| `drawShip(...)` | `"deepskyblue"` | Blue rectangle |
| Each `drawRock(...)` | `"gray"` | Grey circle |

Each drawing function sets its own colour *first*, so it never depends on what ran before it. Try this thought experiment: if `drawShip` did **not** set `fillStyle`, the ship would be painted in whatever colour was left over from the previous function, gold if a star was drawn just before it. It would work by accident, until someone reordered the lines. A function that sets up everything it needs, instead of relying on leftovers, is called **self-contained**, and it's a habit worth building now.

### Trace 3: drawing order matters (the painter's algorithm)

The canvas doesn't keep track of "a star" or "a ship". It only has pixels. Each drawing command **overwrites** whatever pixels were there before. So:

- The night sky is painted **first**, so everything else appears *on top* of it.
- If you drew the sky *last*, it would cover everything, and you'd see only a dark rectangle.

Painting back-to-front, so nearer things cover farther things, is called the **painter's algorithm**, because it's how a painter works on canvas: background first, details last. Your game will redraw the whole scene, in this order, about 60 times a second.

---

## Key terms

| Term | Definition |
|---|---|
| **Pixel** | One tiny square of colour on a screen. |
| **RGB** | Describing a colour by its red, green and blue brightness, each 0–255. |
| **Hexadecimal (hex)** | Counting in base 16 (0–9, a–f). Two hex digits = one byte. |
| **Coordinates** | A pair `(x, y)` naming a pixel: across from the left, down from the top. |
| **Origin** | The point (0, 0): the canvas's top-left corner. |
| **Raster scan** | Drawing or storing pixels row by row, left to right, top to bottom. |
| **Object** | A bundle of related data (properties) and actions (methods). |
| **Property** | A named value inside an object, e.g. `canvas.width`. |
| **Method** | A function inside an object, e.g. `ctx.fill()`. |
| **DOM** | The browser's in-memory model of the page, as a tree of objects. |
| **`document`** | The object representing the whole page. |
| **`null`** | A special value meaning "no object". |
| **Rendering context (`ctx`)** | The object holding a canvas's drawing tools and settings. |
| **State machine** | A system that remembers settings (state) between commands. |
| **Path** | An invisible outline of a shape, built before painting. |
| **Rasterising** | Turning a shape's description into coloured pixels. |
| **Radian** | A unit of angle. A full circle is 2π radians. |
| **Function declaration** | Code that creates a named function: `function name(params) { body }`. |
| **Parameter / argument** | A named input in the declaration / the actual value passed in a call. |
| **Function body** | The statements between `{ }` that run when the function is called. |
| **Scope (local / global)** | Where a name exists: only inside its function / everywhere. |
| **Call stack** | The engine's list of bookmarks for unfinished function calls. |
| **Hoisting** | The engine collecting function declarations before running the file. |
| **`return` / return value** | Ends a function and hands back a value / that value. |
| **`undefined`** | The value a function gives back if it has no `return`. |
| **DRY** | "Don't Repeat Yourself": write code once and reuse it. |
| **Self-contained function** | A function that sets up everything it needs instead of relying on leftovers. |
| **Painter's algorithm** | Drawing from back to front so nearer things cover farther things. |

---

## Review questions

1. Why is a colour channel 0–255, and not 0–100 or 0–1000?
2. Give two reasons why (0, 0) is at the top-left of the screen.
3. In `ctx.fill()`, what is `ctx`, and is `fill` a property or a method?
4. What does `document.getElementById("game")` give back, and how does it know which element you want?
5. Why does `fillRect` use the top-left corner while `arc` uses the centre?
6. What would go wrong if you removed `ctx.beginPath()` from `drawStar`?
7. What's the difference between a parameter and an argument?
8. Walk through what the engine does when it runs `drawRock(200, 250, 10);`.
9. Why would forgetting `return` in `centerX` make the ship disappear without an error message?
10. Why does the night sky have to be drawn before the stars?

<details>
<summary>Check your answers</summary>

1. Each channel is stored in one byte, and one byte holds 0–255 (8 bits).
2. CRT screens drew from the top-left in raster order; and pixels are stored in memory in that same order, so (x, y) maps directly to position y × width + x.
3. `ctx` is the canvas's 2D drawing context (an object). `fill` is a method; it has parentheses.
4. The canvas element's object. It searches the page's DOM for the element whose `id` attribute is `"game"`.
5. Each uses the shape's natural description. A rectangle is filled row by row starting from its top-left, matching the coordinate system and memory order. A circle is defined by its centre and radius, and has no corners.
6. Each new circle would be added to the old outline, so every `fill()` would repaint all the previous circles too.
7. A parameter is the name in the function's declaration; an argument is the actual value given in a call.
8. Evaluate the arguments (200, 250, 10); push a bookmark; create local `x = 200`, `y = 250`, `size = 10`; run the body (set grey, begin path, add circle of radius 10, fill); discard the locals; pop the bookmark and continue.
9. Without `return`, `centerX` gives back `undefined`, so `fillRect` gets an invalid position and paints nothing. Nothing is technically wrong with the grammar, and nothing crashes. It's a logic error.
10. Every drawing overwrites the pixels underneath it. Drawn last, the sky would cover everything (the painter's algorithm).

</details>

---

## Your tasks

All four are in `script.js`, marked with ✏️. Each one shows you exactly what to type and where. Below each task there's a short 🔍 **How** / 💡 **Why** note that links back to the matching section of this chapter. Read those *after* you get the ✅.

## 🧪 Experiments

Do these **after** all 4 tasks have ticks. Make one change, save, refresh, see what happens, then undo it (`Cmd + Z`) before trying the next. Use the section numbers to explain each result.

1. **Move a star** (section 3.3). In Task 1, change `drawStar(300, 150);` to `drawStar(240, 320);`. Where did it go? Try `drawStar(0, 0);` too. Why is only a quarter of it visible?
2. **Ship off the edge** (section 3.7). In Task 2, change `drawShip(215, 590);` to `drawShip(470, 590);`. Why is the ship cut off? (Hint: it's 50 wide.)
3. **Use before writing** (section 3.10). Move the line `drawShip(215, 590);` so it's *above* the `function drawShip` declaration. Does it still work? Which idea from section 3.10 explains it?
4. **Return value vs. the function itself** (sections 1.5 and 3.11). At the very bottom of the file, type these two lines and compare what they print:
   ```js
   console.log(centerX(50));
   console.log(centerX);
   ```
5. **Leaking settings** (section 3.12). In your `drawShip` function, put `//` in front of the `ctx.fillStyle` line to switch it off. What colour is the ship now, and why? Switch it back on.

---

## Summary

- A screen is a grid of **pixels**. Each pixel's colour is three numbers, red, green and blue, from 0 to 255 (one byte each). Hex codes write those bytes in base 16.
- **(0, 0) is the top-left** and **y increases downwards**, because screens were drawn and pixels are stored row by row from the top-left. It's a convention, but a well-motivated one.
- **Objects** bundle **properties** (values) and **methods** (functions). The dot reaches into an object.
- `document.getElementById` finds the canvas in the **DOM**; `getContext("2d")` gives the drawing toolkit, `ctx`.
- The context is a **state machine**: settings like `fillStyle` stay until changed.
- `fillRect` is anchored at its **top-left** (matches the coordinate system, memory order and simple maths). `arc` is anchored at its **centre** (that's how a circle is defined). Angles are in **radians**; a full circle is `Math.PI * 2`.
- A **function declaration** stores a recipe; a **call** runs it. **Arguments** are matched to **parameters** by position. Parameters are **local** to the function.
- The **call stack** lets the engine run a function and return to exactly where it was.
- **`return`** ends a function and replaces the call with a value. Nested calls are evaluated **inside-out**.
- Drawing functions should be **self-contained**, and the scene is drawn **back to front**.

---

## Further reading

| Topic | Where to read more |
|---|---|
| Functions, parameters, scope, the call stack | *Eloquent JavaScript* (Marijn Haverbeke), Chapter 3: "Functions". Free at eloquentjavascript.net. |
| Functions (language-neutral, very gentle) | *Think Python* (Allen B. Downey), Chapter 3: "Functions". Free at greenteapress.com. |
| Designing good functions step by step | *How to Design Programs* (Felleisen, Findler, Flatt, Krishnamurthi), the "design recipe". Free at htdp.org. Uses a different language, but the method is the best there is. |
| Objects, properties and methods | *Eloquent JavaScript*, Chapter 4: "Data Structures: Objects and Arrays" (you'll go deeper in our Chapter 6). |
| The DOM | *Eloquent JavaScript*, Chapter 14: "The Document Object Model" |
| Canvas drawing, paths and arcs | *Eloquent JavaScript*, Chapter 17: "Drawing on Canvas", and the *MDN Canvas Tutorial* (developer.mozilla.org, search "Canvas tutorial"). |
| Pixels, colour and how images are stored | Harvard's *CS50* (cs50.harvard.edu), the lecture and problem set on images ("filter"). |

**Next, Chapter 4: The Game Loop.** You'll learn how animation works, and the stars will start to fall.
