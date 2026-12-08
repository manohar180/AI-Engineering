import test from "node:test";
import assert from "node:assert/strict";
import { tools } from "../src/tools.js";
const [search, filter, stock] = tools;

test("catalogue prices, unknown names and normalized stock lookups", async () => {
  assert.equal((await search.invoke({ productName: " macbook AIR " })).price, 90000);
  assert.deepEqual(await search.invoke({ productName: "TV" }), { found: false });
  assert.deepEqual(await stock.invoke({ productName: "Dell Inspiron" }), { name: "Dell Inspiron", stock: 0, available: false });
});
test("inclusive INR limit, available RAM and missing RAM", async () => {
  const laptops = await filter.invoke({ category: "laptop", maxPrice: 60000 });
  assert.deepEqual(laptops.map(p => p.id), [1, 2, 4]);
  const matches = await filter.invoke({ category: "laptop", maxPrice: 60000, minRamGB: 16 });
  assert.deepEqual(matches.filter(p => p.stock > 0).map(p => p.name), ["ASUS Vivobook"]);
  assert.deepEqual(await filter.invoke({ category: "accessories", minRamGB: 8 }), []);
  assert.equal((await filter.invoke({ category: "accessories", minRamGB: 0 })).length, 2);
  assert.deepEqual(await filter.invoke({ category: "laptop", minRamGB: 32 }), []);
  await assert.rejects(filter.invoke({ category: "laptop", maxPrice: -1 }));
});
test("bundle filter enforces combined price and availability", async () => {
  const result = await filter.invoke({ category: "accessories", maxPrice: 56500, selectedProductNames: ["ASUS Vivobook"] });
  assert.deepEqual(result.map(p => [p.name, p.combinedPrice, p.bundleAvailable]), [["Logitech Mouse", 56500, true]]);
});
