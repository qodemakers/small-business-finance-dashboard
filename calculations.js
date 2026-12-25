// Finance dashboard calculations.
// Works in the browser and in Node (for the test file).
// All amounts are in Canadian dollars. Data is sample/demo data.

function summarise(transactions) {
  const totals = { income: 0, expenses: 0, net: 0 };
  const byMonth = {};
  const byCategory = {};

  for (const t of transactions) {
    const amount = Number(t.amount);
    if (!Number.isFinite(amount)) continue;
    const month = String(t.date).slice(0, 7); // YYYY-MM
    byMonth[month] = byMonth[month] || { income: 0, expenses: 0, net: 0 };
    byCategory[t.category] = byCategory[t.category] || { income: 0, expenses: 0, net: 0 };

    if (t.type === "income") {
      totals.income += amount;
      byMonth[month].income += amount;
      byCategory[t.category].income += amount;
    } else if (t.type === "expense") {
      totals.expenses += amount;
      byMonth[month].expenses += amount;
      byCategory[t.category].expenses += amount;
    }
  }

  totals.net = totals.income - totals.expenses;
  for (const m of Object.values(byMonth)) m.net = m.income - m.expenses;
  for (const c of Object.values(byCategory)) c.net = c.income - c.expenses;

  const round = (n) => Math.round(n * 100) / 100;
  for (const group of [totals, ...Object.values(byMonth), ...Object.values(byCategory)]) {
    group.income = round(group.income);
    group.expenses = round(group.expenses);
    group.net = round(group.net);
  }
  return { totals, byMonth, byCategory };
}

if (typeof module !== "undefined") module.exports = { summarise };
