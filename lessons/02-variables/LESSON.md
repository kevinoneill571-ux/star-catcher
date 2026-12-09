# Chapter 2 · Variables

> **In this chapter** you will learn how a program *remembers* things, which is how the game will keep track of your score, your lives and whether the game is over.
> **Time:** about 45 minutes of reading, plus 25 minutes for the tasks.

### Learning objectives

By the end of this chapter you should be able to:

1. Explain what a **variable** is in terms of the computer's memory.
2. Explain the difference between **declaring** a variable and **assigning** a value to it.
3. Choose correctly between `const` and `let`, and explain why both exist.
4. Explain why `score = score + 10` makes sense, even though it looks wrong in maths.
5. Describe the three basic types (**number**, **string**, **boolean**) and check a value's type with `typeof`.
6. Build text from variables with a **template literal**.
7. Trace a program and write down what every variable holds after each line.

---

## How to use this chapter

1. **Read sections 2.1 to 2.10.** Answer each ✋ **Checkpoint** in your head as you go. Don't type anything yet.
2. **In Chrome:** open this lesson's page and open the console (`Cmd + Option + J`):
   ```
   lessons/02-variables/index.html   (drag this file into Chrome)
   ```
3. **In VS Code:** open `lessons/02-variables/script.js`.
4. **Do the tasks.** Each shows you exactly what to type, between `👇 TYPE BELOW` and `👆 TYPE ABOVE`.
5. After each task: **Save** (`Cmd + S`) → **Chrome** → **Refresh** (`Cmd + R`). Look for the ✅, and watch the **Game memory** box on the page.
6. Answer the **Review questions** at the end.

---

## 2.1 Overview: the tools used in this lesson

| Tool | What it looks like | What it does | Section |
|---|---|---|---|
| **`let`** | `let score = 0;` | Creates a variable whose value **can** be changed later. | 2.3, 2.5 |
| **`const`** | `const gameTitle = "Star Catcher";` | Creates a variable whose value **can't** be changed later. | 2.3, 2.5 |
| **`=` (assignment)** | `score = 30;` | Stores a value in a variable. It does **not** mean "equals". | 2.4 |
| **Number, string, boolean** | `30`, `"Kevin"`, `false` | The three basic types of value. Booleans are new in this chapter. | 2.6 |
| **`typeof`** | `typeof score` | An operator that tells you a value's type, as a string. | 2.6 |
| **Template literal** | `` `${playerName} has ${score} points` `` | Text with gaps that get filled with values. | 2.8 |
| **`console.log`** | `console.log(score);` | The same function as Chapter 1, now used to print what's inside variables. | 2.7 |

**How they fit together:** `let` and `const` *create* the storage, `=` *puts values into* it, and every other line *reads values back out* by using the variable's name. That's the whole life cycle of a variable: **create → store → read**, with `let` variables also allowing **store again**.

---

## 2.2 Memory: where values live

### The problem

In Chapter 1, every value lived for exactly one statement. `console.log(365 * 24)` worked out 8760, printed it, and then 8760 was gone. A game can't work like that. When you catch a star, it needs to *remember* your score so it can add to it later.

### How a computer remembers

Your computer has **memory** (also called **RAM**, random-access memory): billions of storage slots, each holding one byte (8 bits, as in section 1.6). Every slot has a number, called its **address**, the way every house on a street has a house number. The processor stores a value by writing it at an address, and gets it back later by reading from that address.

```
 Address:   ...   1000      1001      1002      1003    ...
          ┌──────────┬──────────┬──────────┬──────────┐
 Memory:  │    ...   │   0      │    ...   │   3      │
          └──────────┴──────────┴──────────┴──────────┘
                         ▲                     ▲
                     "score"               "lives"
```

Remembering raw addresses ("the score is at address 1001") would be miserable and error-prone. So programming languages let you give a storage spot a **name** instead, and the engine keeps track of which address goes with which name. That named storage spot is a **variable**.

### The labelled-box model

A good mental model, used by many introductory textbooks, is a **labelled box**:

```
   score          lives          playerName
 ┌───────┐      ┌───────┐      ┌─────────┐
 │   0   │      │   3   │      │ "Kevin" │
 └───────┘      └───────┘      └─────────┘
```

- The **label** is the variable's name. You choose it.
- The **contents** are the variable's current value.
- Using the name in your code means "look in the box with this label and use what's inside."

The box model isn't exactly how the engine works internally, but it predicts the behaviour correctly for everything in this course until Chapter 6, where we'll refine it.

> **Why it's built this way:** Names are for humans; addresses are for the machine. Letting the engine translate between them means you can think about *what* you're storing ("the score") instead of *where* ("address 1001").

> ✋ **Checkpoint 2.2:** What's the difference between a variable's *name* and its *value*?
> <details><summary>Answer</summary>The name is the label you use in code (<code>score</code>). The value is what's currently stored inside (<code>30</code>).</details>

---

## 2.3 Declaring a variable

```js
let score = 0;
```

This single line does **two separate things**:

1. **Declaration:** `let score` → "Create a new variable called `score`." The engine sets aside storage and records the name.
2. **Initialisation:** `= 0` → "Put the value `0` in it straight away."

The first value a variable receives is called its **initial value**.

Each part of the line has one job:

| Piece | Job |
|---|---|
| `let` | A **keyword**: a word with a fixed meaning in JavaScript. Here: "I'm declaring a new variable." |
| `score` | The **identifier**: the name you're giving it. |
| `=` | The **assignment operator**: "store the value on the right into the variable on the left." |
| `0` | The value to store. |
| `;` | End of statement. |

### Declaring happens once

You declare a variable **once**. After that, you just use its name. Writing `let score` a second time in the same file is an error, because you're asking to create a box that already exists:

```
SyntaxError: Identifier 'score' has already been declared
```

Notice it's a *syntax* error (Chapter 1, section 1.9): the engine catches it during parsing, so none of your file runs.

> **Why it's built this way:** If redeclaring were allowed, it would be easy to accidentally create a *second* `score` and lose track of which one the game is using. Refusing makes that mistake impossible.

---

## 2.4 Assignment: the `=` operator

### `=` means "store", not "equals"

In maths, `x = 5` is a *statement of fact*: x and 5 are the same. In JavaScript, `=` is an **action**: *"work out the value on the right, then store it in the variable on the left."*

This is why some textbooks read `score = 30` aloud as **"score gets 30"** or **"store 30 in score"**, never "score equals 30". The difference is everything when you get to the next line.

### Why `score = score + 10` makes sense

In maths, *x = x + 10* is impossible: no number equals itself plus ten. But remember the rule from section 1.7: **expressions are always evaluated first.** So the engine handles `score = score + 10;` in three steps:

```
   score = score + 10;
           └────┬────┘
                │  STEP 1: evaluate the right side.
                │          Read the score box → 0.  Add 10 → 10.
   ▲            │
   └────────────┘  STEP 2: store 10 in the score box
                           (the old 0 is replaced and gone)
```

The right side is fully worked out *before* anything is stored. There's never a moment where `score` has to equal two things at once: it holds 0, then it holds 10.

Run the same line three times and the box goes **0 → 10 → 20 → 30**.

### Assignment replaces

A variable holds **one value at a time**. Storing a new value throws the old one away. There's no history, unless you write code to keep one.

### Shorthand you'll see in real code

| Shorthand | Means exactly the same as |
|---|---|
| `score += 10;` | `score = score + 10;` |
| `lives -= 1;` | `lives = lives - 1;` |
| `lives--;` | `lives = lives - 1;` |
| `score++;` | `score = score + 1;` |

> **Why it's built this way:** Programs constantly update something based on its current value: add to a score, move a position, count down a timer. "Read, calculate, store back" is the most common pattern in all of programming, and the evaluate-right-side-first rule is what makes it work.

> ✋ **Checkpoint 2.4:** After these three lines, what's in `x`?
> ```js
> let x = 5;
> x = x * 2;
> x = x + 1;
> ```
> <details><summary>Answer</summary><code>11</code>. 5 → (5 × 2) = 10 → (10 + 1) = 11.</details>

---

## 2.5 `const` and `let`: two kinds of variable

```js
const gameTitle = "Star Catcher";   // can never be reassigned
let score = 0;                      // can be reassigned
```

- **`let`** declares a variable that **can** be reassigned later with `=`.
- **`const`** (short for *constant*) declares a variable that **can't**. It must be given its value on the same line it's declared, and that's final.

Trying to change a `const` stops your program with a runtime error:

```js
gameTitle = "Other Game";
// TypeError: Assignment to constant variable.
```

### Why have `const` at all?

If `let` can do everything `const` can do *and more*, why not use `let` everywhere?

Because **many bugs come from values changing when they shouldn't.** In a big program, a variable might be used in fifty places. If it's a `let`, any one of those fifty places could accidentally change it, and you'd have to check them all to find the bug. If it's a `const`, the engine *guarantees* it never changes, and you can stop worrying about it.

`const` is a **promise you make to yourself (and anyone reading your code)**, which the computer enforces for you.

### The professional rule

> Use `const` by default. Use `let` only when you know the value needs to change.

In this game: the title and your name never change during a game, so they're `const`. The score, lives and game-over flag change as you play, so they're `let`.

### What about `var`?

Old tutorials (and sometimes AI-generated code) use `var` to declare variables. It's the original way from 1995. It has confusing rules that caused so many bugs that `let` and `const` were added to the language in 2015 to replace it. You don't need `var`. If you see it, read it as "an old-fashioned `let`."

> ✋ **Checkpoint 2.5:** A variable holds the number of seconds in a minute. `const` or `let`? What about a variable holding the time left on a countdown?
> <details><summary>Answer</summary>Seconds in a minute never changes → <code>const</code>. Time left changes every second → <code>let</code>.</details>

---

## 2.6 The three basic types, in depth

Chapter 1 introduced numbers and strings. This chapter adds a third type, and these three together are called **primitive types**: the simplest building blocks every other kind of data is made from.

### Numbers

```js
let score = 0;
let speed = 2.5;
let temperature = -4;
```

Whole numbers, decimals and negatives are all the same type, `number`. Inside the computer, JavaScript stores every number in a fixed-size format using 64 bits, called **floating point**. "Floating" refers to the decimal point being allowed to move (float) to different positions, like scientific notation (2.5 × 10³).

A fixed number of bits means there's a limit to precision, the same way 1/3 can't be written exactly as a decimal (0.3333...). Some decimals can't be stored exactly in binary, so:

```js
console.log(0.1 + 0.2);   // 0.30000000000000004
```

This isn't a JavaScript bug. Almost every programming language does the same, because they all use the same floating-point standard. For a game it doesn't matter; for money, programmers count in whole cents to avoid it.

### Strings

```js
const playerName = "Kevin";
const gameTitle = 'Star Catcher';
```

Text, stored as a sequence of character codes (section 1.6). You can use double quotes `"..."` or single quotes `'...'`; they mean the same thing. Pick one style and stick with it. (Backticks `` `...` `` also make strings, with extra powers; see section 2.8.)

### Booleans

```js
let isGameOver = false;
```

A **boolean** has exactly **two** possible values: `true` and `false`. No quotes: `true` and `false` are keywords, not text.

Booleans are named after **George Boole**, a 19th-century mathematician who worked out an algebra of true and false, now called *Boolean logic*. It turned out to be exactly how computer circuits work: every bit is a tiny yes/no switch. A boolean is the most basic kind of value a computer can have.

Booleans answer **yes/no questions**:

| Question | Boolean variable |
|---|---|
| Is the game over? | `isGameOver` |
| Is the left arrow key held down? | `isLeftPressed` |
| Has the player got a shield? | `hasShield` |

On their own they don't do much. Their power comes in Chapter 5, when the program uses them to make **decisions**: *if* the game is over, *then* show "GAME OVER".

**Careful:** `false` and `"false"` are completely different. `false` is a boolean. `"false"` is a five-letter string that happens to spell a word. In Chapter 5 you'll see that the computer treats any non-empty string as meaning "yes", so `"false"` would behave like `true`. It's a classic, sneaky bug.

### Checking a type with `typeof`

```js
console.log(typeof 30);        // "number"
console.log(typeof "Kevin");   // "string"
console.log(typeof false);     // "boolean"
console.log(typeof "30");      // "string"  ← looks like a number, isn't
```

`typeof` is an **operator** (like `+`), not a function, so it doesn't need parentheses. It gives back the name of the value's type, as a string. It's a useful debugging tool when something "looks like a number" but isn't behaving like one.

> **Why it's built this way:** Each type supports different operations. You do maths with numbers, join and display strings, and make decisions with booleans. Knowing a value's type tells you, and the engine, what you can do with it.

> ✋ **Checkpoint 2.6:** What does `typeof "true"` give? Why?
> <details><summary>Answer</summary><code>"string"</code>. The quote marks make it text, even though it spells a boolean.</details>

---

## 2.7 Using a variable: reading its value

Whenever the engine meets a variable's name in an expression, it **reads** the variable: it looks in the box and swaps the name for the value inside, *at that moment*. This is called **evaluating** the variable.

```js
const playerName = "Kevin";
console.log(playerName);     // engine reads the box → console.log("Kevin")
console.log("playerName");   // a string, no lookup  → prints the word playerName
```

Two rules follow from this, and both matter a lot:

**1. No quotes means "look it up"; quotes mean "this exact text".** That's the boundary from section 1.6 again: code vs. data.

**2. The value is read when the line runs, not when you wrote it.** Because statements run top to bottom (section 1.4), the *position* of a line decides which value it sees:

```js
let score = 0;
console.log(score);   // prints 0
score = 30;
console.log(score);   // prints 30
```

Same name, different values, because the box's contents changed in between.

### Using a variable before it exists

```js
console.log(lives);   // ReferenceError
let lives = 3;
```

The engine reaches line 1, looks for a box labelled `lives`, and it hasn't been created yet. That's a **runtime error** (section 1.9) called a `ReferenceError`: the name refers to nothing usable.

> ✋ **Checkpoint 2.7:** What does this print, and why?
> ```js
> let a = 1;
> let b = a;
> a = 2;
> console.log(b);
> ```
> <details><summary>Answer</summary><code>1</code>. Line 2 read <code>a</code>'s value (1) at that moment and stored a copy in <code>b</code>. Changing <code>a</code> later doesn't touch <code>b</code>'s box.</details>

---

## 2.8 Template literals: filling text with values

### The problem

To build "Kevin has 30 points and 2 lives left" from variables using `+` (section 1.7), you'd write:

```js
playerName + " has " + score + " points and " + lives + " lives left"
```

That's hard to read and easy to break: forget one space or one `+` and the result is wrong.

### The solution

```js
const statusMessage = `${playerName} has ${score} points and ${lives} lives left`;
```

A string written with **backticks** `` ` `` (the key under `Esc`) is a **template literal**. It works like a fill-in-the-blanks form.

### How the engine builds it

1. It scans the text for **placeholders**, written `${ ... }`.
2. For each one, it **evaluates the expression inside** (section 1.7). `${score}` reads the `score` box → `30`.
3. It **converts the result to a string** (`30` → `"30"`).
4. It **joins** everything together, in order, into one finished string.

```
 `${playerName} has ${score} points and ${lives} lives left`
     │                 │                   │
     ▼                 ▼                   ▼
  "Kevin"      +  " has " + "30" + " points and " + "2" + " lives left"
                              ▼
          "Kevin has 30 points and 2 lives left"
```

Anything can go inside `${ }`, not just a variable name: `${score * 2}` or `${lives + 1}` work too, because the engine just evaluates whatever expression is there.

### It's a snapshot

The template is filled in **once**, when that line runs. The result is an ordinary, finished string. If `score` changes afterwards, `statusMessage` does **not** update; it still says 30. To show a new score, you build a new message. (In the finished game, the score display will be rebuilt many times a second, so it always looks current.)

> **Why it's built this way:** Combining text with values is one of the most common things programs do (every "Welcome back, Kevin!" on every website). Template literals were added to JavaScript in 2015 to make it readable and much harder to get wrong.

> ✋ **Checkpoint 2.8:** If `lives` is 2, what is `` `Lives: ${lives - 1}` ``?
> <details><summary>Answer</summary><code>"Lives: 1"</code>. The expression inside <code>${ }</code> is evaluated first.</details>

---

## 2.9 Naming rules and conventions

There are **rules** (the engine enforces them) and **conventions** (programmers agree on them so code is readable).

### Rules

- Names can contain letters, digits, `_` and `$`, but **can't start with a digit**. (`player1` ✅, `1player` ❌)
- **No spaces.** (`player name` ❌)
- **Case-sensitive.** `score`, `Score` and `SCORE` are three different variables.
- Can't be a **reserved word**: a keyword the language already uses, such as `let`, `const`, `function` or `true`.

### Conventions

- **camelCase:** start lowercase, then capitalise each new word: `playerName`, `isGameOver`, `highScore`. It's the JavaScript standard.
- **Descriptive names:** `score`, not `s`. Code is read far more often than it's written.
- **Booleans start with `is`, `has` or `can`:** `isGameOver`, `hasShield`. Then code reads like a question: `if (isGameOver)`.

> **Why it matters:** Good names are the cheapest documentation there is. When you read code an AI wrote for you, unclear names are one of the first signs of trouble.

---

## 2.10 How the pieces work together

Here's your finished `script.js`, traced line by line. In textbooks this is called a **trace table** (or *memory table*): one row per statement, one column per variable, showing what's in each box *after* that line runs. A dash `—` means the variable doesn't exist yet.

| # | Statement | gameTitle | playerName | score | lives | isGameOver | Console shows |
|---|---|---|---|---|---|---|---|
| 1 | `const gameTitle = "Star Catcher";` | "Star Catcher" | — | — | — | — | |
| 2 | `console.log(gameTitle);` | " | — | — | — | — | `Star Catcher` |
| 3 | `const playerName = "Kevin";` | " | "Kevin" | — | — | — | |
| 4 | `console.log(playerName);` | " | " | — | — | — | `Kevin` |
| 5 | `let score = 0;` | " | " | 0 | — | — | |
| 6 | `let lives = 3;` | " | " | 0 | 3 | — | |
| 7 | `let isGameOver = false;` | " | " | 0 | 3 | false | |
| 8 | `score = score + 10;` | " | " | **10** | 3 | false | |
| 9 | `score = score + 10;` | " | " | **20** | 3 | false | |
| 10 | `score = score + 10;` | " | " | **30** | 3 | false | |
| 11 | `lives = lives - 1;` | " | " | 30 | **2** | false | |
| 12 | `console.log(score);` | " | " | 30 | 2 | false | `30` |
| 13 | `console.log(lives);` | " | " | 30 | 2 | false | `2` |
| 14 | `` const statusMessage = `...`; `` | " | " | 30 | 2 | false | |
| 15 | `console.log(statusMessage);` | " | " | 30 | 2 | false | `Kevin has 30 points and 2 lives left` |

(`"` means "same as above".)

What to notice:

- **Lines 1–7 create** variables. Each box appears in the row where it's declared.
- **Lines 8–11 change** variables. Only the box on the left of `=` changes; every other column stays the same.
- **Lines 12–15 read** variables. Reading never changes anything.
- **Line 14** combines four of the earlier steps: it reads three boxes, converts their values to text, joins them, and stores the result in a new box. That's the "create → store → read" cycle from section 2.1, all in one statement.
- The **Game memory** panel on the lesson page shows the final row of this table.

Drawing a trace table by hand is one of the best ways to understand any piece of code. When a program surprises you, trace it.

---

## Key terms

| Term | Definition |
|---|---|
| **Memory (RAM)** | The computer's working storage: billions of numbered slots. |
| **Address** | The number of one memory slot. |
| **Variable** | A named storage location that holds a value. |
| **Identifier** | The name of a variable (or function). |
| **Keyword / reserved word** | A word with a fixed meaning in the language, such as `let`, `const`, `true`. |
| **Declaration** | Creating a variable: `let score`. |
| **Initialisation / initial value** | Giving a variable its first value / that first value. |
| **Assignment** | Storing a value in a variable with `=`. |
| **`let` / `const`** | Declares a variable that can / can't be reassigned. |
| **Primitive type** | A basic kind of value: number, string, boolean (and a few more later). |
| **Floating point** | The format computers use to store numbers with decimals. |
| **Boolean** | A value that is either `true` or `false`. |
| **`typeof`** | An operator that gives back the name of a value's type. |
| **Evaluate (a variable)** | Read its current value. |
| **ReferenceError** | A runtime error: using a name that doesn't exist (yet). |
| **TypeError** | A runtime error: doing something a value doesn't allow, such as reassigning a `const`. |
| **Template literal** | A backtick string with `${ }` placeholders that get filled with values. |
| **camelCase** | Naming style: `playerName`, `isGameOver`. |
| **Trace table** | A table showing every variable's value after each line runs. |

---

## Review questions

1. Describe a variable in terms of memory, addresses and names.
2. `let score = 0;` does two things. What are they?
3. In one sentence, explain what `=` does in JavaScript, and why it isn't "equals".
4. Explain step by step how the engine runs `lives = lives - 1;` when `lives` holds 3.
5. Why is it good practice to use `const` by default?
6. What's the difference between `false` and `"false"`? Why does it matter?
7. A template literal is a "snapshot". What does that mean?
8. What's the error if you use a variable on a line *above* the one where it's declared? Is it a syntax or a runtime error?

<details>
<summary>Check your answers</summary>

1. Memory is a long row of numbered slots (addresses). A variable is a slot (or group of slots) that the engine lets you refer to by a name instead of its address.
2. Declares a new variable called `score`, and initialises it with the value 0.
3. It evaluates the right side and stores the result in the variable on the left. It's an action, not a statement that two things are the same.
4. Read `lives` → 3. Subtract 1 → 2. Store 2 in `lives`, replacing the 3.
5. The engine guarantees a `const` never changes, which removes a whole category of bugs and tells readers it's fixed.
6. `false` is a boolean; `"false"` is a string. In decisions, a non-empty string counts as "yes", so `"false"` would act like `true`.
7. Its placeholders are filled in once, when the line runs. Later changes to the variables don't update it.
8. A `ReferenceError`. It's a runtime error: the file parsed fine, and the engine only discovers the problem when it reaches that line.

</details>

---

## Your tasks

All five are in `script.js`, marked with ✏️. Each one shows you exactly what to type and where. Below each task there's a short 🔍 **How** / 💡 **Why** note that links back to the matching section of this chapter.

## 🧪 Experiments

Do these **after** all 5 tasks have ticks. Make one change, save, refresh, see what happens, then undo it (`Cmd + Z`) before trying the next. Use the section numbers to explain each result.

1. **Break a `const`** (section 2.5). In Task 2, change `let score = 0;` to `const score = 0;`. Save and refresh. Read the red error: which line does it point to, and why that line?
2. **Use a box before it exists** (section 2.7). At the very top of the file (line 1), type `console.log(score);`. What error do you get? Delete the line afterwards.
3. **Make the same box twice** (section 2.3). At the very bottom of the file, type `let lives = 5;`. Why does *nothing* run now? Delete it afterwards.
4. **Ask what type something is** (section 2.6). At the very bottom, type these and compare:
   ```js
   console.log(typeof "3");
   console.log(typeof 3);
   console.log(0.1 + 0.2);
   ```

---

## Summary

- Memory is a huge row of numbered slots. A **variable** is a storage spot with a **name**, so you never deal with addresses.
- `let score = 0;` **declares** a variable and **initialises** it. You declare each variable once.
- `=` means **store**: evaluate the right side first, then put the result in the variable on the left. That's why `score = score + 10` works.
- `const` can't be reassigned; `let` can. Use `const` unless the value must change.
- The three primitive types so far: **number** (64-bit floating point), **string** (character codes) and **boolean** (`true`/`false`). `typeof` tells you which.
- A variable's name is replaced by its value **at the moment the line runs**.
- **Template literals** fill `${ }` placeholders with evaluated values, once.
- A **trace table** shows what every variable holds after every line. It's the best tool for understanding code.

---

## Further reading

| Topic | Where to read more |
|---|---|
| Variables, `let`, `const`, assignment ("bindings") | *Eloquent JavaScript* (Marijn Haverbeke), Chapter 2: "Program Structure". Free at eloquentjavascript.net. It uses a "tentacles" model instead of boxes, which is a useful second picture. |
| Numbers, strings, booleans, template literals | *Eloquent JavaScript*, Chapter 1: "Values, Types, and Operators" |
| Variables, expressions and statements (language-neutral) | *Think Python* (Allen B. Downey), Chapter 2: "Variables, Expressions and Statements". Free at greenteapress.com. |
| Memory and how data is stored | Harvard's *CS50* (cs50.harvard.edu), the lecture on memory. |
| Why `0.1 + 0.2` isn't exactly `0.3` | Search for "floating point" on *MDN Web Docs* (developer.mozilla.org), or the short site 0.30000000000000004.com. |
| Official reference | *MDN Web Docs*: search "let", "const", "typeof", "template literals". |

**Next, Chapter 3: Drawing & Functions.** The game finally appears on screen, and you'll learn to write your own functions.
