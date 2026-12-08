import test from "node:test";
import assert from "node:assert/strict";
import { tools, breakdown, budgetStatus, total } from "../src/tools.js";

test("the four registered tools reproduce all official INR values", async () => {
  const [sum, category, grouped, budget] = tools;
  assert.deepEqual(await sum.invoke({}), { total: 13500 });
  assert.deepEqual(await category.invoke({ category: " Food " }), { category: "food", amount: 2200 });
  assert.deepEqual(await category.invoke({ category: "rent" }), { found: false });
  assert.deepEqual(await grouped.invoke({}), { food: 2200, travel: 1800, shopping: 5500, entertainment: 2200, utilities: 1800 });
  assert.deepEqual(await budget.invoke({ proposedAmount: 8000 }), { budget: 20000, spent: 13500, remaining: 6500, afterPurchase: -1500, shortfall: 1500 });
  await assert.rejects(budget.invoke({ proposedAmount: -1 }));
});
test("empty ledger and overspent budget", () => {
  assert.equal(total([]), 0);
  assert.deepEqual(breakdown([]), {});
  assert.equal(budgetStatus(undefined, 21000).remaining, -1000);
});
