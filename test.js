const assert = require("assert");
const { summarise } = require("./calculations.js");

const sample = [
  { date: "2026-01-05", type: "income", category: "Sales", amount: 1200 },
  { date: "2026-01-12", type: "expense", category: "Supplies", amount: 180.5 },
  { date: "2026-02-03", type: "income", category: "Sales", amount: 1450 },
  { date: "2026-02-10", type: "expense", category: "Shipping", amount: 210.25 },
];

const r = summarise(sample);
assert.strictEqual(r.totals.income, 2650);
assert.strictEqual(r.totals.expenses, 390.75);
assert.strictEqual(r.totals.net, 2259.25);
assert.strictEqual(r.byMonth["2026-01"].net, 1019.5);
assert.strictEqual(r.byCategory["Sales"].income, 2650);
console.log("All finance dashboard tests passed.");
