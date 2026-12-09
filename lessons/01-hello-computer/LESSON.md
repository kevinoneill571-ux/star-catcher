# Chapter 1 · Hello, Computer

> **In this chapter** you will run your first program, learn what the computer is actually doing when it runs it, and fix your first bug.
> **Time:** about 45 minutes of reading, plus 20 minutes for the tasks.

### Learning objectives

By the end of this chapter you should be able to:

1. Describe, in plain words, what happens between saving `script.js` and seeing output in Chrome.
2. Explain what a **statement**, a **function**, a **value** and an **expression** are.
3. Explain *why* text needs quote marks and numbers don't.
4. Predict what the `+` operator will do with numbers and with text.
5. Read an error message and use it to find a bug.

---

## How to use this chapter

1. **Read sections 1.1 to 1.10.** This is the textbook part. Don't type anything yet. Answer each ✋ **Checkpoint** in your head as you reach it.
2. **In Chrome:** open this lesson's page and open the console (`Cmd + Option + J`):
   ```
   lessons/01-hello-computer/index.html   (drag this file into Chrome)
   ```
3. **In VS Code:** open `lessons/01-hello-computer/script.js`.
4. **Do the tasks.** Each one shows you exactly what to type, between `👇 TYPE BELOW` and `👆 TYPE ABOVE`.
5. After each task: **Save** (`Cmd + S`) → **Chrome** → **Refresh** (`Cmd + R`) → look for ✅.
6. Answer the **Review questions** at the end. If you can answer them without looking back, you've got it.

---

## 1.1 Overview: the tools used in this lesson

Before looking at how anything works, here is every tool you'll use in this lesson and what it does. Each one is explained in detail later in the chapter.

| Tool | What it looks like | What it does | Section |
|---|---|---|---|
| **`console.log`** | `console.log("Hi");` | A **function** that prints a value in the browser's console. It's the only function in this lesson. | 1.5 |
| **String** | `"Hello"` | A piece of text. The quote marks tell the computer "this is data, not code". | 1.6 |
| **Number** | `365` | A numeric value the computer can do maths with. | 1.6 |
| **Arithmetic operators** | `+  -  *  /` | Symbols that combine two values into a new one. | 1.7 |
| **Comment** | `// a note` | Text the computer skips completely. It's for humans. | 1.8 |
| **Statement** | one line ending in `;` | A single complete instruction. | 1.4 |

That's a short list, on purpose. Every program you will ever read, however big, is built from a small set of ideas like these, combined in many ways. The rest of this chapter builds those ideas from the bottom up.

---

## 1.2 What a computer actually does

At the lowest level, a computer can only do a few very simple things, extremely fast:

- **Store** numbers in its memory.
- **Fetch** a number from memory.
- **Do arithmetic** on numbers (add, subtract, compare...).
- **Decide which instruction to do next**, based on a result.

That's it. A computer has no idea what a "game", a "star" or a "score" is. Everything it does is built out of these tiny steps, performed billions of times per second by the chip at its centre, the **processor** (or **CPU**, central processing unit).

The processor only understands **machine code**: long sequences of numbers, each meaning something like "add these two memory locations". Nobody writes everyday software in machine code, because it's unreadable for humans. Instead, we write in a **programming language** like JavaScript, which is designed to be readable by people, and a program translates it into machine code for us.

> **Why it's built this way:** Simple, fast steps are easy to build reliably in hardware. Complex behaviour comes from combining them. Programming languages exist so that humans can describe those combinations in words and symbols instead of raw numbers.

> ✋ **Checkpoint 1.2:** Does the processor understand the word "score"? If not, how does a game keep score?
> <details><summary>Answer</summary>No. The processor only stores and calculates numbers. The <i>programmer</i> decides that one particular stored number means "the score".</details>

---

## 1.3 How your code gets from a file to the screen

When you open the lesson page in Chrome, here's what actually happens, in order:

```
 ┌──────────────┐    ┌────────────────────┐    ┌─────────────────────┐    ┌─────────┐
 │ 1. Chrome    │ ─▶ │ 2. Chrome finds    │ ─▶ │ 3. The JavaScript   │ ─▶ │ 4. Your │
 │ opens        │    │ <script src=       │    │ engine reads the    │    │ output  │
 │ index.html   │    │ "script.js"> and   │    │ whole file, then    │    │ appears │
 │              │    │ loads that file    │    │ runs it line by line│    │         │
 └──────────────┘    └────────────────────┘    └─────────────────────┘    └─────────┘
```

1. **`index.html` is the page.** HTML is a language for describing what's *on* a page: headings, text, boxes. It doesn't *do* anything by itself.
2. **The `<script>` tag connects the page to your code.** Near the bottom of `index.html` is the line `<script src="script.js"></script>`. It tells Chrome: "go and get `script.js`, and run it."
3. **Chrome's JavaScript engine runs it.** Every browser has a built-in program called a **JavaScript engine** (Chrome's is called *V8*). The engine first reads your whole file to understand it (section 1.9), then runs it from top to bottom, translating each instruction into machine code as it goes.
4. **Your output appears.** In this lesson, the output goes to the **console**, a panel that's part of Chrome's **developer tools**.

This also explains the **edit → save → refresh** loop. Chrome only reads `script.js` when the page loads. Saving in VS Code changes the file on disk, but Chrome doesn't know until you refresh. Refreshing makes it load and run the file again from the start.

> **Why it's built this way:** Keeping the page (HTML) and the behaviour (JavaScript) in separate files means each can change without breaking the other. Almost every website works like this.

> ✋ **Checkpoint 1.3:** What is the job of the `<script>` line in `index.html`?
> <details><summary>Answer</summary>It tells Chrome which JavaScript file to load and run for this page.</details>

---

## 1.4 Statements: one instruction at a time

A program is a list of **statements**. A statement is one complete instruction, like a sentence in English. In JavaScript, a statement usually ends with a semicolon `;`, the same way a sentence ends with a full stop.

```js
console.log("Hello from my very first program!");   // statement 1
console.log("Hi, I'm Kevin!");                      // statement 2
```

The engine runs statements **in order, top to bottom, one at a time**. Statement 2 doesn't start until statement 1 has completely finished. This is called **sequential execution**, and it's the most important rule for predicting what code will do: *to know what happens, read from the top down.*

Textbooks call this the **flow of control**: the path the computer takes through your code. For now the path is a straight line. In later chapters you'll learn to make it branch (`if`) and repeat (loops).

> **Why it's built this way:** The processor itself works through instructions one after another. Sequential order makes programs **predictable**: the same code, run with the same inputs, always does the same thing in the same order.

---

## 1.5 Functions: named actions

### What a function is

A **function** is a named, reusable set of instructions. Somebody writes the instructions once and gives them a name. After that, anyone can use the name to run all of those instructions, without knowing or repeating how they work inside.

You already use this idea in everyday life. "Make a cup of tea" is a name for a whole sequence of steps (boil water, add teabag, wait, pour...). You don't list the steps every time; you just say the name. Computer scientists call this **abstraction**: hiding the details behind a simple name, so you can think about *what* something does instead of *how*.

`console.log` is a function that the browser's makers wrote for you. Inside, it does a lot of work: it turns your value into text, works out how to display it, and draws it in the console panel. You don't need to know any of that. You just **call** it by name.

### Reading `console.log("Hi");` piece by piece

| Piece | Name | Meaning |
|---|---|---|
| `console` | an **object** | A named bundle of related tools. The browser provides it. |
| `.` | the **dot operator** | "Look inside the thing on the left and get the thing on the right." |
| `log` | a **function** (inside `console`) | The tool that prints one line. |
| `(` `)` | **call parentheses** | "Run this function **now**." |
| `"Hi"` | an **argument** | The input you're handing to the function. |
| `;` | end of statement | "This instruction is complete." |

So `console.log("Hi");` reads as: *"Get the `log` tool out of the `console` bundle, and run it now, giving it the text `Hi`."*

### Why the dot?

The console has *several* tools, not just `log`. There's also `console.error` (prints in red), `console.warn` (prints in yellow), `console.table`, and more. Grouping related tools inside one object, and using the dot to reach them, keeps them organised. It's like a folder with files inside: `console` is the folder, `log` is one file in it.

You'll see this **object-dot-thing** pattern constantly. In Chapter 3 you'll use `ctx.fillRect`, which means "the `fillRect` tool inside the `ctx` object."

### Why the parentheses?

Parentheses are what make the function **run**. Without them, you'd only be *referring* to the function, not using it:

- `console.log` → "the log tool" (just naming it, like pointing at a kettle)
- `console.log("Hi")` → "use the log tool, with this input" (actually boiling the water)

Whatever you put inside the parentheses is called the **argument**: the information the function needs to do its job. `console.log` needs to know *what* to print, so you give it one argument.

> **Why it's built this way:** Functions let people build on each other's work. The browser's makers solved "how to display text in the console" once, so nobody else ever has to. In Chapter 3 you'll write your own functions, so you can do the same for yourself.

> ✋ **Checkpoint 1.5:** In `console.warn("Careful!")`, what is the object, what is the function, and what is the argument?
> <details><summary>Answer</summary>Object: <code>console</code>. Function: <code>warn</code>. Argument: <code>"Careful!"</code>.</details>

---

## 1.6 Values and types: numbers and strings

A **value** is a piece of data: something the program works with. Every value has a **type**, which tells the computer what kind of data it is and what can be done with it. This lesson uses two types.

### Numbers

```js
365
24
3.14
-5
```

Written plainly, with no quote marks. The computer can do arithmetic with them.

### Strings (text)

```js
"Hello from my very first program!"
"Hi, I'm Kevin!"
"10"
```

A **string** is a sequence of characters (letters, digits, spaces, punctuation) wrapped in quote marks. It's called a *string* because it's a string of characters, like beads on a thread.

### Why text needs quote marks

When the engine reads your file, it has to decide, for every word, whether it's **code** (an instruction, or a name it should look up) or **data** (text it should just keep as-is).

Consider `console.log(Hello);`. Without quotes, the engine thinks `Hello` is the *name of something* it should look up. It finds nothing called `Hello`, and stops with an error. With quotes, `console.log("Hello");`, the engine knows: "this is just text. Don't interpret it, just carry it around."

Quote marks are the boundary between *code the computer understands* and *data the computer just stores*. Everything between the opening `"` and the closing `"` is treated as plain data, letter for letter.

### Why `"10"` and `10` are different things

This is one of the most important ideas in all of programming, so let's go to the very bottom of it.

Computer memory only stores numbers, and ultimately it stores them as **bits**: tiny electronic switches that are either on or off, written as 1 or 0. A group of 8 bits is called a **byte**. So *everything*, including text, pictures and sound, has to be stored as patterns of 1s and 0s.

**How a number is stored.** Numbers are stored in **binary** (base 2). In everyday decimal (base 10), each column is worth ten times the one to its right: ones, tens, hundreds. In binary, each column is worth *two* times the one to its right: ones, twos, fours, eights.

```
 Column value:   8   4   2   1
 Bits for ten:   1   0   1   0     →  8 + 2 = 10
```

So the number `10` is stored as `1010`, and the processor can add, subtract and multiply it directly.

**How a string is stored.** Text can't be stored as "a quantity", so instead every character is given a number, called its **character code**, from a big agreed-upon table called **Unicode**. (Its first 128 entries come from an older table called **ASCII**, from the 1960s.) In that table:

| Character | `0` | `1` | `5` | `A` | `a` | space |
|---|---|---|---|---|---|---|
| Code | 48 | 49 | 53 | 65 | 97 | 32 |

So the string `"10"` is stored as *two codes*: 49 (the symbol "1") followed by 48 (the symbol "0").

| You write | What's stored | Meaning |
|---|---|---|
| `10` | `1010` (binary for ten) | The quantity ten |
| `"10"` | `49, 48` | The symbol "1" followed by the symbol "0" |

They look the same on screen, but to the computer they're completely different. `"10"` is no more a quantity than the word `"cat"` is. This is why the **type** of a value matters so much.

> **Why it's built this way:** Text and numbers need different operations. You want to add quantities but spell-check words. Storing them differently, and labelling each value with a type, lets the computer apply the right operations to each.

> ✋ **Checkpoint 1.6:** Using the table above, what codes are stored for the string `"15"`?
> <details><summary>Answer</summary>49 (for "1") followed by 53 (for "5").</details>

---

## 1.7 Expressions and operators

### Expressions

An **expression** is any piece of code that produces a value. `365` is an expression (it produces 365). `365 * 24` is also an expression: it produces 8760.

**The engine always works out (evaluates) an expression completely before using its result.** So in

```js
console.log(365 * 24);
```

the order is:

1. Evaluate `365 * 24` → **8760**
2. Call `console.log` with the argument **8760**

`console.log` never sees "365 * 24". It only ever receives the finished answer. Hold on to this rule: **arguments are evaluated before the function is called.** It applies to every function call you will ever write.

### Statements vs. expressions

These two words are easy to mix up, so here is the difference:

- An **expression** *produces a value*: `365 * 24`, `"Hi"`, `10 + 5`.
- A **statement** *does something*: `console.log(365 * 24);`

Statements often contain expressions, the way a sentence contains phrases.

### Operators

An **operator** is a symbol that combines values to make a new value. The values it works on are called its **operands**.

| Operator | Meaning | Example | Result |
|---|---|---|---|
| `+` | add (or join; see below) | `10 + 5` | `15` |
| `-` | subtract | `10 - 5` | `5` |
| `*` | multiply | `10 * 5` | `50` |
| `/` | divide | `10 / 5` | `2` |

Why `*` and `/` instead of `×` and `÷`? Programming languages were designed around the characters on standard keyboards. `×` and `÷` aren't there; `*` and `/` are.

Operators follow the same **order of operations** as school maths: `*` and `/` happen before `+` and `-`. So `2 + 3 * 4` is `14`, not `20`. Use parentheses to change the order: `(2 + 3) * 4` is `20`.

### The two jobs of `+`

The `+` operator checks the **types** of its operands, then decides what to do:

- **number + number → addition.** `10 + 5` → `15`.
- **string + anything → joining.** `"10" + "5"` → `"105"`. If either side is a string, JavaScript turns the other side into a string too and sticks them end to end. Joining strings is called **concatenation**.

Go back to section 1.6. `"10"` is the codes `49, 48` and `"5"` is `53`. There's no sensible way to "add" symbols as quantities, so `+` does the only thing that makes sense for text: it puts one after the other, giving `49, 48, 53`, which displays as `105`.

> **Why it's built this way:** Joining text is extremely common (`"Score: " + 30`), and the designers of JavaScript chose to reuse the `+` symbol for it. It's convenient, but it means **you must always know your types**. A number that's secretly a string (very common with anything a person types into a web form) will be joined instead of added: `"5" + 5` gives `"55"`, not `10`.

> ✋ **Checkpoint 1.7:** What does `console.log(1 + 2 + "3")` print? (Hint: the engine works left to right.)
> <details><summary>Answer</summary><code>33</code>. First <code>1 + 2</code> is two numbers → <code>3</code>. Then <code>3 + "3"</code> has a string → joined → <code>"33"</code>.</details>

---

## 1.8 Comments

```js
// This is a comment. The computer skips it.
```

Anything after `//` on a line is a **comment**. When the engine reads your file, it throws comments away before running anything. They exist only for humans.

Good comments explain **why** code does something, because the code itself already shows *what* it does. In this course, the comments in `script.js` are also your task instructions.

---

## 1.9 Errors: when the computer can't understand you

### Reading happens before running

Section 1.3 said the engine reads your *whole file* before running it. This step is called **parsing**. During parsing, the engine breaks your code into small pieces called **tokens** (names like `console`, symbols like `(`, strings like `"Hi"`) and checks that they're arranged according to the language's grammar, called its **syntax**.

Only if the *entire file* passes this check does the engine start running the first statement.

### What happens in Task 4

The broken line is:

```js
console.log("I fixed my first bug!);
```

The engine reads `"` and starts collecting a string. It collects `I fixed my first bug!);` and keeps looking for the closing `"`. It never finds one before the line ends, and a string isn't allowed to run onto the next line. The grammar is broken, so parsing fails, and the engine reports a **`SyntaxError`**.

Because parsing failed, **nothing runs**, not even the lines above the mistake. That's why your Task 1–3 messages disappear when you switch this line on.

### Reading an error message

```
Uncaught SyntaxError: Invalid or unexpected token     script.js:206
```

| Part | Meaning |
|---|---|
| `Uncaught` | Nothing in your code handled this problem, so the program stopped. |
| `SyntaxError` | The **kind** of error: the grammar is wrong. |
| `Invalid or unexpected token` | The engine's description: it hit a piece it didn't expect. |
| `script.js:206` | **Where**: the file, then the line number. (Yours may be different.) |

The line number is where the engine *noticed* the problem. Usually that's the line with the mistake, but sometimes the real cause is just above it. Always check the reported line and the one before it.

### Two families of errors

| | Syntax errors | Runtime errors |
|---|---|---|
| **When** | During parsing, before anything runs | While the code is running |
| **Example** | Missing quote mark | Using a name that doesn't exist |
| **What runs** | Nothing at all | Everything *above* the broken line runs; it stops there |

Textbooks also describe a third family, **logic errors**: the code runs without any error message, but does the wrong thing (say, adding 1 to the score instead of 10). The computer can't catch these for you. Only testing can, which is why the lesson pages check your results.

> **Why it's built this way:** Running *nothing* is safer than running *half* a program that the computer couldn't fully understand. An engine that guessed what you meant would sometimes guess wrong, silently, and those are the hardest bugs of all to find.

> ✋ **Checkpoint 1.9:** You misspell `console` as `consle` on line 5. The program prints lines 1–4, then stops with a red error. Is that a syntax error or a runtime error? How can you tell?
> <details><summary>Answer</summary>A runtime error. The grammar is fine (it's just an unknown name), so parsing succeeded and lines 1–4 ran. It stopped when it reached the name it couldn't find.</details>

---

## 1.10 How the pieces work together

Here's your finished `script.js`, traced exactly the way the engine handles it. Textbooks call this a **trace**: following the program step by step, the way the computer would. It's one of the most useful skills you can build.

**Step 1: Parse.** The engine reads the whole file, discards every comment, and checks the grammar. Everything is fine, so it moves on.

**Step 2: Run each statement in order.**

| # | Statement | What the engine does | Console shows |
|---|---|---|---|
| 1 | `console.log("Hello from my very first program!");` | The argument is a string, already a finished value. Calls `log` with it. | `Hello from my very first program!` |
| 2 | `console.log("Hi, I'm Kevin!");` | Same pattern. | `Hi, I'm Kevin!` |
| 3 | `console.log(365 * 24);` | Evaluates `365 * 24`: both numbers, so multiply → `8760`. Calls `log` with `8760`. | `8760` |
| 4 | `console.log("10" + "5");` | Evaluates `"10" + "5"`: strings, so join → `"105"`. Calls `log`. | `105` |
| 5 | `console.log(10 + 5);` | Evaluates `10 + 5`: numbers, so add → `15`. Calls `log`. | `15` |
| 6 | `console.log("I fixed my first bug!");` | String argument. Calls `log`. | `I fixed my first bug!` |

Notice the pattern every line follows: **evaluate the argument first → then call the function with the result.**

**How does the checklist know?** `index.html` loads a helper file, `shared/checker.js`, *before* your script. It quietly keeps a copy of everything you pass to `console.log`. After your script finishes, it checks those copies and ticks off each task. By the end of the course you'll be able to read and understand that file yourself.

---

## Key terms

| Term | Definition |
|---|---|
| **Program** | A list of instructions for a computer. |
| **Processor (CPU)** | The chip that carries out instructions. |
| **Machine code** | The numeric instructions a processor understands directly. |
| **Bit / byte** | A single 1 or 0 / a group of 8 bits. |
| **Binary** | Counting in base 2, using only 1s and 0s. |
| **JavaScript engine** | The program inside a browser that reads and runs JavaScript. |
| **Statement** | One complete instruction, usually ending in `;`. |
| **Sequential execution / flow of control** | Running statements one at a time, top to bottom / the path the computer takes through the code. |
| **Function** | A named, reusable set of instructions. |
| **Abstraction** | Hiding details behind a simple name. |
| **Call** | To run a function, written with `( )`. |
| **Argument** | A value given to a function when you call it. |
| **Object** | A named bundle of related tools and data, e.g. `console`. |
| **Value / type** | A piece of data / the kind of data it is. |
| **String** | A value made of text characters, written in quotes. |
| **Character code / Unicode / ASCII** | The number used to store one character / the worldwide table of those numbers / its older, smaller predecessor. |
| **Expression** | Code that produces a value, e.g. `365 * 24`. |
| **Operator / operand** | A symbol that combines values, e.g. `+` / a value it works on. |
| **Concatenation** | Joining strings end to end. |
| **Comment** | Text after `//` that the computer ignores. |
| **Parsing / token** | Reading and checking the whole file before running it / one small piece of code. |
| **Syntax / syntax error** | A language's grammar rules / an error that breaks them. |
| **Runtime error / logic error** | An error found while running / code that runs but does the wrong thing. |
| **Trace** | Following a program step by step, the way the computer would. |

---

## Review questions

Try to answer these without scrolling back up.

1. You edit `script.js` and save, but Chrome still shows the old output. Why, and what do you do?
2. In `console.log("Hi")`, what is `console`, what is `log`, and what job do the parentheses do?
3. Why does `console.log(Hello);` (no quotes) cause an error?
4. `"10"` and `10` look identical in the console. How are they different inside the computer?
5. In `console.log(2 + 3);`, which happens first: the addition or the call to `console.log`?
6. What does `"3" + 4` produce, and why?
7. Why did switching on the broken line in Task 4 stop the lines *above* it from running too?
8. Name the three families of errors, and say which one the computer can't detect for you.

<details>
<summary>Check your answers</summary>

1. Chrome only reads the file when the page loads. Refresh (`Cmd + R`), or hard refresh (`Cmd + Shift + R`).
2. `console` is an object (a bundle of tools), `log` is a function inside it, and the parentheses call (run) it.
3. Without quotes, `Hello` is treated as a name to look up, and nothing has that name.
4. `10` is stored as the quantity ten (binary `1010`); `"10"` is stored as two character codes (49, 48).
5. The addition. Arguments are always evaluated before the function is called.
6. `"34"`. One side is a string, so `+` joins instead of adding.
7. The engine parses the whole file before running any of it. A syntax error means parsing fails, so nothing runs.
8. Syntax, runtime and logic errors. Logic errors: the code runs fine but does the wrong thing.

</details>

---

## Your tasks

All four tasks are in `script.js`, marked with ✏️. Each one shows you exactly what to type and where. The page in Chrome shows ✅ when each is done.

## 🧪 Experiments

Do these **after** all 4 tasks have ticks. Type each one at the very bottom of `script.js` (below the last 👆 marker), then save and refresh. Predict what will happen *before* you refresh.

1. **Remove a semicolon.** Delete the `;` from the end of your Task 2 line. Does it still work? (JavaScript can usually work out where a statement ends without it, but we keep them for clarity. Put it back.)
2. **More maths.** Type `console.log(10 / 3);`. Then try `console.log(10 % 3);`. What do you think `%` does? (Hint: think about remainders.)
3. **Capital letters matter.** Type `Console.log("hi");` with a capital **C**. Read the error: is it a syntax error or a runtime error? (Section 1.9.) Then delete the line.
4. **Mix text and numbers.** Type `console.log("I have " + 3 + " lives");`. Use section 1.7 to explain the result.

---

## Summary

- A computer can only do tiny steps (store, fetch, calculate, decide), but it does billions per second. Languages like JavaScript let us describe those steps in readable words.
- Chrome loads `index.html`, which loads `script.js`. The JavaScript engine **parses** the whole file, then runs it **top to bottom, one statement at a time**.
- A **function** is a named action. You **call** it with `( )` and give it **arguments**. `console.log` is a function inside the `console` object.
- Every value has a **type**. Numbers are stored in binary as quantities; strings are stored as character codes. That's why `"10" + "5"` joins and `10 + 5` adds.
- Expressions are always **evaluated first**, then their result is used.
- A **syntax error** means the engine couldn't read your code, so it runs nothing. The error message tells you the kind of problem and the line.

---

## Further reading

This chapter's structure and order of topics follow well-regarded introductory programming texts. If you want a second explanation of any idea, these are excellent:

| Topic | Where to read more |
|---|---|
| Values, numbers, strings, operators | *Eloquent JavaScript* (Marijn Haverbeke), Chapter 1: "Values, Types, and Operators". Free online at eloquentjavascript.net. |
| Statements, programs, the flow of control | *Eloquent JavaScript*, Chapter 2: "Program Structure" |
| What a program is; the three kinds of errors | *Think Python* (Allen B. Downey), Chapter 1: "The Way of the Program". Free online at greenteapress.com. The ideas apply to any language. |
| Bits, binary, and how characters are stored | Harvard's *CS50*, Week 0 lecture (free at cs50.harvard.edu). For a deeper, very readable book: *Code: The Hidden Language of Computer Hardware and Software* (Charles Petzold). |
| Official reference for `console.log` and operators | *MDN Web Docs* (developer.mozilla.org). Search "console.log" or "arithmetic operators". |

**Next, Chapter 2: Variables.** Values so far have lived for one line and vanished. Next you'll learn how a program *remembers* things, which is how the game will keep track of your score.
