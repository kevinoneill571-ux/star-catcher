# ⭐ Star Catcher — Learn to Code by Building a Game

You're going to learn real programming by building a real game, one concept at a time.
By the end you'll have a playable arcade game — **and you'll understand every line of it**, because you wrote it.

**The game:** You fly a little ship along the bottom of a night sky. Stars fall — catch them for points. Rocks fall too — dodge them or lose a life. It gets faster as you go. Three lives, then game over. Beat your high score.

---

## 🛠 Setup (one time, ~10 minutes)

1. **Install a code editor: [VS Code](https://code.visualstudio.com/)** (free). It's what most professionals use. You *could* use any text editor, but VS Code colours your code and catches typos.
2. **Use Chrome** for running lessons. Its developer tools are the best for beginners.
3. In VS Code: **File → Open Folder…** and choose this `star-catcher` folder. You'll see all the lessons in the sidebar.
4. Open `lessons/01-hello-computer/index.html` in Chrome (drag the file into a Chrome window).

That's it. No installing packages, no terminal, no build step. Just files and a browser — which is how the web actually works underneath all the fancy tools.

## 🔗 Lesson pages (drag into Chrome)

| Lesson | Open this file in Chrome |
|---|---|
| 1 · Hello, Computer | `lessons/01-hello-computer/index.html` |
| 2 · Variables | `lessons/02-variables/index.html` |
| 3 · Drawing & Functions | `lessons/03-drawing-and-functions/index.html` |
| 4 · The Game Loop | `lessons/04-game-loop/index.html` |

## 🔁 How each lesson works

Every lesson folder has three files:

| File | What to do with it |
|---|---|
| `LESSON.md` | **Read this first.** A textbook chapter: an overview of every tool in the lesson, then how each one works from the ground up, how they work together, key terms, checkpoints and review questions. (In VS Code, right-click it → *Open Preview* for nice formatting.) |
| `script.js` | **Your workspace.** Do the ✏️ tasks here. |
| `index.html` | **Open in Chrome.** Shows a checklist that turns ✅ as you finish tasks. |

### How the chapters are written

Each `LESSON.md` is written like a first-year (100-level) college programming textbook chapter, in plain language for complete beginners. Every chapter follows the same structure:

1. **Learning objectives:** what you'll be able to do by the end.
2. **Overview:** a table of every tool (function, keyword, operator) used in the lesson, and how they fit together.
3. **Ground-up sections:** how each tool works, starting from what the computer is physically doing, plus a **"Why it's built this way"** note.
4. **✋ Checkpoints:** quick questions in the middle of the chapter to check you're following.
5. **How the pieces work together:** step-by-step traces of your actual code.
6. **Key terms, review questions and a summary.**
7. **Further reading:** matching chapters in well-regarded free textbooks: *Eloquent JavaScript* (Haverbeke), *Think Python* (Downey), *How to Design Programs*, and Harvard's *CS50*.

### Doing a task

Every task in `script.js` looks like this:

```js
// ------------------------------------------------------------
//  ✏️ TASK 1 — Say hello to yourself
// ------------------------------------------------------------
//  TYPE THIS on the empty line below ...
//
//      console.log("Hi, I'm Sam!");
//
//  ✅ Done when: ...

// 👇 TYPE BELOW
                                  ← you type here
// 👆 TYPE ABOVE
```

1. Read the task. It tells you **exactly what to type**.
2. Type it on the **empty line(s) between `👇 TYPE BELOW` and `👆 TYPE ABOVE`**.
3. **Save** in VS Code (`Cmd+S`).
4. Switch to **Chrome** and **refresh** the lesson page (`Cmd+R`).
5. The task gets a ✅ on the page. On to the next one!

Lines starting with `//` are notes for you. The computer ignores them, so never type your code on those lines.

> If you saved but nothing changed, Chrome may be showing an old copy. Do a hard refresh with `Cmd+Shift+R`.

> When you type `(` or `"`, VS Code sometimes adds the closing `)` or `"` for you. That's normal, but check your finished line matches the example exactly, with no extras.

Once the game starts moving (Lesson 4 onward), each lesson starts with the finished code from the one before — so if you get badly stuck you can still move on.

## 🗺 The roadmap

| # | Lesson | You'll learn | The game gets… |
|---|---|---|---|
| 1 | Hello, Computer | Running code, `console.log`, strings vs numbers, reading errors | — |
| 2 | Variables | `let` / `const`, numbers, booleans, template literals | A memory: score & lives |
| 3 | Drawing & Functions | Coordinates, functions, parameters, `return` | A ship, stars & rocks on screen |
| 4 | The Game Loop | Animation, `requestAnimationFrame`, update → draw, `%` wrap-around | Movement! Stars fall |
| 5 | Controls | `if` / `else`, comparisons, keyboard events | You can steer the ship |
| 6 | Objects | Grouping data: `{ x, y, speed }` | Cleaner code for ship & stars |
| 7 | Arrays & Loops | Lists of things, `for` loops | Dozens of stars at once |
| 8 | Collisions | Logic with `&&` and `||`, geometry | Catching stars & hitting rocks |
| 9 | Game States | Start screen, playing, game over, restart | A complete game loop |
| 10 | Polish | Randomness, difficulty, high score saved with `localStorage` | It's actually fun |
| 11 | Organizing Code | Splitting into files, modules, reading your own code | Professional structure |
| 12 | Git & Sharing | Version control, publishing your game online | Your friends can play it |

✅ = available now: **Lessons 1–4**. The rest get built as you finish them, so we can adjust the pace to you.

## 🧭 Learning the "right way" — some ground rules

1. **Type the code, don't paste it.** Your fingers learn things your eyes skip over. This sounds silly; it's the biggest difference-maker.
2. **Predict before you run.** Before refreshing, say out loud what you think will happen. When you're wrong, that's the moment you actually learn.
3. **Break things on purpose.** Every lesson has 🧪 Experiments. Do them. Knowing *how* code breaks is most of debugging.
4. **Read the red text.** Errors aren't failure; they're the computer telling you exactly where it's confused.
5. **Keep the console open.** `Cmd+Option+J` in Chrome. Always.

## 🤖 Using Claude while you learn (without short-circuiting it)

You learn by struggling a little — so ask for help in a way that keeps the struggle productive:

- ✅ *"I'm on Lesson 3 Task 2. Here's my code. Don't fix it — give me a hint about what's wrong."*
- ✅ *"Explain what `ctx.arc` does, like I'm a beginner."*
- ✅ *"I finished Lesson 4. Review my script.js like a senior developer would."*
- ✅ *"Why does my error say 'drawShip is not defined'?"*
- ⚠️ *"Write Task 2 for me"* — fine when you're truly stuck, but then **delete it and retype it yourself** from memory.
