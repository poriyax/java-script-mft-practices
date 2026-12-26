/**
 * Exercise 1 – Named Exports
 *
 * Create a new file called mathUtils.js and write the following inside it:
 *
 *   1) Export a constant called PI with the value 3.14159.
 *   2) Export a function called circleArea(radius) that returns
 *      PI * radius * radius.
 *   3) Export a function called squarePerimeter(side) that returns
 *      side * 4.
 *   4) Also declare (but do NOT export directly) a constant called
 *      internalNote = "math helpers". This should NOT be accessible
 *      from outside the module.
 *
 * Then in your main file:
 *   5) Import PI, circleArea, and squarePerimeter using named imports.
 *   6) Log PI.
 *   7) Log circleArea(5).
 *   8) Log squarePerimeter(8).
 */

// ── mathUtils.js ──────────────────────────────
// export const PI = 3.14159;
//
// const internalNote = "math helpers"; // NOT exported
//
// export const circleArea = function (radius) {
//   return PI * radius * radius;
// };
//
// export const squarePerimeter = function (side) {
//   return side * 4;
// };
// ─────────────────────────────────────────────

// Answer (main file):
// import { PI, circleArea, squarePerimeter } from "./mathUtils.js";
//
// console.log(PI);                  // 3.14159
// console.log(circleArea(5));       // 78.53975
// console.log(squarePerimeter(8));  // 32

/**
 * Exercise 2 – Renamed and Grouped Exports
 *
 * Create a new file called userUtils.js and write the following:
 *
 *   1) Declare (but do not export immediately):
 *        - userName = "Hossein"
 *        - userAge  = 23
 *        - userCity = "Tehran"
 *   2) At the bottom of the file, export all three in ONE export
 *      statement using { }.
 *      When exporting userAge, rename it to age.
 *      (just like totalQuantity was exported as totalItems)
 *
 * Then in your main file:
 *   3) Import userName, age, and userCity from userUtils.js.
 *   4) Log all three.
 */

// ── userUtils.js ──────────────────────────────
// const userName = "Hossein";
// const userAge  = 23;
// const userCity = "Tehran";
//
// export { userName, userAge as age, userCity };
// ─────────────────────────────────────────────

// Answer (main file):
// import { userName, age, userCity } from "./userUtils.js";
//
// console.log(userName); // "Hossein"
// console.log(age);      // 23
// console.log(userCity); // "Tehran"

/**
 * Exercise 3 – Default Export and Import *
 *
 * Create a new file called greetings.js and write the following:
 *
 *   1) Export a named constant called language = "JavaScript".
 *   2) Export a DEFAULT function called greetUser(name) that logs:
 *      "Welcome, NAME! Happy coding."
 *
 * Then in your main file:
 *   3) Import the default export as greetUser and the named export
 *      language in the SAME import statement.
 *   4) Also import everything from greetings.js using * as Greetings.
 *   5) Call greetUser("Neda").
 *   6) Log language.
 *   7) Call Greetings.default("Armita") (this is how you call the
 *      default export when using import *).
 */

// ── greetings.js ──────────────────────────────
// export const language = "JavaScript";
//
// export default function greetUser(name) {
//   console.log(`Welcome, ${name}! Happy coding.`);
// }
// ─────────────────────────────────────────────

// Answer (main file):
// import greetUser, { language } from "./greetings.js";
// import * as Greetings from "./greetings.js";
//
// greetUser("Neda");           // "Welcome, Neda! Happy coding."
// console.log(language);       // "JavaScript"
// Greetings.default("Armita"); // "Welcome, Armita! Happy coding."

/**
 * Exercise 4 – Live Bindings
 *
 * Create a new file called counter.js and write the following:
 *
 *   1) Export a variable called count = 0.
 *   2) Export a function called increment() that increases count by 1
 *      and logs: "Count is now: VALUE" (VALUE is the new count).
 *
 * Then in your main file:
 *   3) Import count and increment from counter.js.
 *   4) Log count (should be 0).
 *   5) Call increment() three times.
 *   6) Log count again.
 *      Before running it, write your prediction in a comment:
 *      will count still show 0, or will it show the updated value?
 *      (Hint: ES module exports are LIVE bindings — they always reflect
 *      the current value of the exported variable.)
 */

// ── counter.js ────────────────────────────────
// export let count = 0;
//
// export const increment = function () {
//   count++;
//   console.log(`Count is now: ${count}`);
// };
// ─────────────────────────────────────────────

// Answer (main file):
// import { count, increment } from "./counter.js";
//
// console.log(count); // 0
//
// increment(); // "Count is now: 1"
// increment(); // "Count is now: 2"
// increment(); // "Count is now: 3"
//
// // Prediction: count will show 3, NOT 0.
// // ES module imports are live bindings — they always reflect the
// // current value of the exported variable in the source module.
// console.log(count); // 3

/**
 * Exercise 5 – ES5 Module Pattern (IIFE)
 *
 * Write an IIFE (immediately invoked function expression) that creates
 * a private inventory module:
 *
 *   - Private variable: items = []
 *   - Private variable: maxCapacity = 10
 *   - Public method: addItem(name, qty) that pushes { name, qty } into
 *     items and logs: "QTY × NAME added."
 *   - Public method: getTotal() that returns the total number of items
 *     summed across all entries (use reduce on items, summing qty).
 *   - Public method: listItems() that logs each item in the format:
 *     "QTY × NAME"
 *   - The returned object should expose ONLY addItem, getTotal, and
 *     listItems — not items or maxCapacity.
 *
 * Store the result in a variable called inventoryModule.
 *
 * 1) Call inventoryModule.addItem("Laptop", 3).
 * 2) Call inventoryModule.addItem("Phone", 5).
 * 3) Call inventoryModule.listItems().
 * 4) Log inventoryModule.getTotal() — should be 8.
 * 5) Try logging inventoryModule.items and inventoryModule.maxCapacity.
 *    Write your prediction in a comment: what will you see?
 */

// Answer:
const inventoryModule = (function () {
  const items = [];
  const maxCapacity = 10; // private — never exposed

  const addItem = function (name, qty) {
    items.push({ name, qty });
    console.log(`${qty} × ${name} added.`);
  };

  const getTotal = function () {
    return items.reduce((sum, item) => sum + item.qty, 0);
  };

  const listItems = function () {
    items.forEach((item) => console.log(`${item.qty} × ${item.name}`));
  };

  return { addItem, getTotal, listItems };
})();

inventoryModule.addItem("Laptop", 3); // "3 × Laptop added."
inventoryModule.addItem("Phone", 5); // "5 × Phone added."
inventoryModule.listItems();
// "3 × Laptop"
// "5 × Phone"
console.log(inventoryModule.getTotal()); // 8

// Prediction: both will be undefined — items and maxCapacity are private
// and were never included in the returned object.
console.log(inventoryModule.items); // undefined
console.log(inventoryModule.maxCapacity); // undefined

/**
 * Exercise 6 – Module Pattern: Extending a Module
 *
 * Continue from Exercise 5. The inventoryModule is already defined.
 *
 * 1) Write a second IIFE that takes inventoryModule as an argument
 *    (pass it in when calling the IIFE at the bottom).
 *    Call the result inventoryReporter.
 * 2) Inside it, expose a method called report() that:
 *      - Calls inventoryModule.listItems() to print all items.
 *      - Logs: "Total items in stock: N" (N is inventoryModule.getTotal()).
 * 3) Call inventoryReporter.report().
 */

// Answer:
const inventoryReporter = (function (invModule) {
  const report = function () {
    invModule.listItems();
    console.log(`Total items in stock: ${invModule.getTotal()}`);
  };

  return { report };
})(inventoryModule);

inventoryReporter.report();
// "3 × Laptop"
// "5 × Phone"
// "Total items in stock: 8"

/**
 * Exercise 7 – CommonJS vs ES Modules: Concept Questions
 *
 * Answer each question by writing a short value or keyword in a comment.
 * (These are concept questions — no code to run.)
 *
 * 1) In CommonJS (Node.js), what keyword do you use to import a module?
 *    // Answer: ___
 *
 * 2) In CommonJS, what object/property do you use to export from a module?
 *    // Answer: ___
 *
 * 3) In ES Modules, what happens if you try to use a named export that
 *    was NOT exported from the source module?
 *    // Answer: ___
 *
 * 4) Can you use top-level await (await outside of any async function)
 *    in a CommonJS file?
 *    // Answer: ___
 *
 * 5) What is the difference between a named export and a default export?
 *    Write one key difference in a comment.
 *    // Answer: ___
 */

// Answer:

// 1) require
//    e.g. const { addToCart } = require("./shoppingCart.js");

// 2) module.exports or exports
//    e.g. exports.addToCart = function () { ... };

// 3) SyntaxError at parse time — the import will fail before the code runs.
//    e.g. import { notExported } from "./file.js"; → SyntaxError

// 4) No — top-level await only works in ES Modules (.mjs or "type":"module").
//    CommonJS files use require() which is synchronous, and do not support
//    top-level await.

// 5) A named export requires curly braces when importing: { addToCart }.
//    A default export has no name — the importer can name it anything:
//    import createOrder from "./file.js";
//    Each file can have only ONE default export but MANY named exports.

/**
 * Exercise 8 – Polyfilling: Concept Questions
 *
 * Answer each question in a comment.
 *
 * 1) What problem does polyfilling solve? (one sentence)
 *    // Answer: ___
 *
 * 2) Which npm package is used to polyfill modern JavaScript features
 *    like Array.from, Promise, and Object.assign for older browsers?
 *    // Answer: ___
 *
 * 3) Which npm package is used specifically to polyfill async/await
 *    for older browsers?
 *    // Answer: ___
 *
 * 4) If you write the class field:
 *      greeting = "Hey";
 *    inside a class, what does polyfilling do with this in older
 *    environments that don't support class fields?
 *    // Answer: ___
 */

// Answer:

// 1) Polyfilling adds missing built-in features (like Promise or Array.from)
//    to older browsers that do not support them natively, so the same
//    code can run across different browser versions.

// 2) core-js
//    Imported with: import "core-js/stable";

// 3) regenerator-runtime
//    Imported with: import "regenerator-runtime/runtime";

// 4) Polyfilling transpiles the class field into a regular property
//    assignment inside the constructor, so old environments that do not
//    understand the class field syntax can still run the code.
//    e.g. greeting = "Hey" becomes this.greeting = "Hey" inside constructor().

/**
 * Bonus 1 – Predict the Output (Module Execution Order)
 *
 * Imagine you have two files:
 *
 *   --- logger.js ---
 *   console.log("logger.js is running");
 *   export const message = "Hello from logger";
 *
 *   --- main.js ---
 *   import { message } from "./logger.js";
 *   console.log("main.js is running");
 *   console.log(message);
 *
 * In a comment, write the EXACT order the three console.log lines
 * will appear and explain why the module file runs before the main file.
 *
 * // Prediction:
 * // 1st: ___
 * // 2nd: ___
 * // 3rd: ___
 * // Why does the imported module run first? ___
 */

// Answer:

// Prediction:
// 1st: "logger.js is running"
// 2nd: "main.js is running"
// 3rd: "Hello from logger"
//
// Why does the imported module run first?
// ES Modules are parsed and executed BEFORE the importing file runs.
// When main.js sees the import statement, the JavaScript engine first
// downloads, parses, and fully executes logger.js. Only after that does
// it continue running the rest of main.js. This is the same behavior
// shown in the lesson where "The module has been exported." appeared
// before "The module has been imported." in the console.

/**
 * Bonus 2 – Find and Fix the Bug (Module Pattern)
 *
 * Here is a broken module pattern:
 *
 *   const counterModule = (function () {
 *     let count = 0;
 *
 *     return {
 *       increment: function () { count++; },
 *       getCount: count,
 *     };
 *   })();
 *
 *   counterModule.increment();
 *   counterModule.increment();
 *   console.log(counterModule.getCount); // Expected: 2
 *
 * 1) Before running it, write your prediction in a comment:
 *    will getCount show 2, or something else?
 * 2) Run it and check.
 * 3) Fix the bug so getCount always returns the current count.
 *    (Hint: the problem is in how getCount is defined — it captures
 *    the VALUE of count at creation time, not a live reference.)
 */

// Answer:

// Prediction: 0 — getCount copies the VALUE of count (which is 0) when
// the IIFE first runs. Later calls to increment() update the private
// count variable, but getCount still holds the old number 0.

const brokenCounterModule = (function () {
  let count = 0;
  return {
    increment: function () {
      count++;
    },
    getCount: count, // BUG: copies the value 0 right now, not a live reference
  };
})();

brokenCounterModule.increment();
brokenCounterModule.increment();
console.log(brokenCounterModule.getCount); // 0 — NOT 2

// Fixed version: make getCount a FUNCTION so it reads count each time
const fixedCounterModule = (function () {
  let count = 0;
  return {
    increment: function () {
      count++;
    },
    getCount: function () {
      return count;
    }, // reads current value every call
  };
})();

fixedCounterModule.increment();
fixedCounterModule.increment();
console.log(fixedCounterModule.getCount()); // 2

/**
 * Bonus 3 – Build It: Mini Plugin System Using Module Pattern
 *
 * Combine the ES5 module pattern and the concept of extending modules
 * to build a small plugin system.
 *
 * 1) Create a base module called appCore using an IIFE:
 *      - Private array: plugins = []
 *      - Public method: registerPlugin(name) that pushes name into
 *        plugins and logs: "Plugin 'NAME' registered."
 *      - Public method: listPlugins() that logs all plugin names
 *        or "No plugins registered." if the array is empty.
 *      - Public method: pluginCount() that returns plugins.length.
 *
 * 2) Create a second IIFE called analyticsPlugin that receives appCore
 *    as a parameter. Inside it:
 *      - Call appCore.registerPlugin("Analytics") immediately.
 *      - Expose a method called trackEvent(eventName) that logs:
 *        "Analytics tracked: EVENTNAME"
 *    Pass appCore when calling this IIFE.
 *
 * 3) Create a third IIFE called notificationPlugin that receives
 *    appCore as a parameter. Inside it:
 *      - Call appCore.registerPlugin("Notifications") immediately.
 *      - Expose a method called sendNotification(message) that logs:
 *        "Notification sent: MESSAGE"
 *    Pass appCore when calling this IIFE.
 *
 * 4) Call appCore.listPlugins() — should show both plugins.
 * 5) Log appCore.pluginCount() — should be 2.
 * 6) Call analyticsPlugin.trackEvent("page_view").
 * 7) Call notificationPlugin.sendNotification("Welcome!").
 */

// Answer:
const appCore = (function () {
  const plugins = [];

  const registerPlugin = function (name) {
    plugins.push(name);
    console.log(`Plugin '${name}' registered.`);
  };

  const listPlugins = function () {
    if (plugins.length === 0) {
      console.log("No plugins registered.");
    } else {
      plugins.forEach((pluginName) => console.log(pluginName));
    }
  };

  const pluginCount = function () {
    return plugins.length;
  };

  return { registerPlugin, listPlugins, pluginCount };
})();

const analyticsPlugin = (function (core) {
  core.registerPlugin("Analytics"); // "Plugin 'Analytics' registered."

  const trackEvent = function (eventName) {
    console.log(`Analytics tracked: ${eventName}`);
  };

  return { trackEvent };
})(appCore);

const notificationPlugin = (function (core) {
  core.registerPlugin("Notifications"); // "Plugin 'Notifications' registered."

  const sendNotification = function (message) {
    console.log(`Notification sent: ${message}`);
  };

  return { sendNotification };
})(appCore);

appCore.listPlugins();
// "Analytics"
// "Notifications"

console.log(appCore.pluginCount()); // 2

analyticsPlugin.trackEvent("page_view"); // "Analytics tracked: page_view"
notificationPlugin.sendNotification("Welcome!"); // "Notification sent: Welcome!"
