// ===================================================================
// checker.js — the "teacher" that grades your lessons.
//
// You do NOT need to understand this file yet. By the end of the
// course you will, and that's a fun milestone: come back and read it!
//
// What it does:
//   1. Watches everything you console.log() so it can check it.
//   2. Notices if your script crashes with an error.
//   3. Runs each lesson's checks and shows ✅ / ❌ on the page.
// ===================================================================

// --- 1. Record every console.log call (and still print it normally) ---
const loggedValues = []; // each entry is the list of things passed to one console.log
const originalLog = console.log;
console.log = function (...args) {
  loggedValues.push(args);
  originalLog.apply(console, args);
};

// --- 2. Notice crashes ---
let scriptCrashed = false;
window.addEventListener("error", function () {
  scriptCrashed = true;
});

// --- 3. Run checks once the whole page (including your script) has loaded ---
function runChecks(checks) {
  window.addEventListener("load", async function () {
    const list = document.getElementById("checklist");
    const banner = document.getElementById("banner");
    let passedCount = 0;

    for (const check of checks) {
      let passed = false;
      try {
        passed = Boolean(await check.pass()); // some checks wait a moment (e.g. to see if things move)
      } catch (error) {
        passed = false; // e.g. you haven't created that variable yet
      }
      if (passed) passedCount++;

      const item = document.createElement("li");
      item.className = passed ? "pass" : "fail";
      item.innerHTML =
        `<span class="icon">${passed ? "✅" : "⬜️"}</span>` +
        `<div><strong>${check.task}</strong>` +
        (check.how ? `<div class="how">${check.how}</div>` : "") +
        (passed ? "" : `<details><summary>Need a hint?</summary>${check.hint}</details>`) +
        `</div>`;
      list.appendChild(item);
    }

    if (scriptCrashed) {
      banner.className = "banner error";
      banner.innerHTML =
        "💥 Your script crashed, so it stopped running at the broken line. " +
        "Open the <b>Console</b> (Mac: <kbd>Cmd</kbd>+<kbd>Option</kbd>+<kbd>J</kbd> in Chrome) " +
        "to see the red error message — it tells you the file and line number.";
    } else if (passedCount === checks.length) {
      banner.className = "banner success";
      banner.innerHTML = "🎉 Lesson complete! Every check passed. On to the next one.";
    } else {
      banner.className = "banner";
      banner.innerHTML = `${passedCount} of ${checks.length} tasks done. Save your file, then refresh this page (<kbd>Cmd</kbd>+<kbd>R</kbd>) to re-check.`;
    }
  });
}

// Helper used by checks: did any console.log contain this kind of value?
function someLog(testFn) {
  return loggedValues.some((args) => args.some(testFn));
}

// Helper used by checks: pause for a number of milliseconds (1000 ms = 1 second).
function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
