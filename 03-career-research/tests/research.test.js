import test from "node:test";
import assert from "node:assert/strict";
import { createSearch, verifySources } from "../src/research.js";

const url = "https://example.org/role";
const asMessage = result => ({ type: "tool", name: "tavily_search", content: JSON.stringify(result) });
test("invoke installed Tavily tool with local search transport and verify citations", async () => {
  const search = createSearch({ apiWrapper: { rawResults: async () => ({ results: [{ url, content: "Example listing" }] }) } });
  const result = await search.invoke({ query: "example role" }, { callbacks: [{ handleToolStart() { console.log("[tool] tavily_search (fixture transport)"); } }] });
  verifySources([asMessage(result)], "Source: " + url, true);
  assert.throws(() => verifySources([asMessage(result)], "https://example.org/invented", true));
  assert.equal(verifySources([asMessage(result)], "Summary", true), "Summary\n\nSources retrieved:\n" + url);
});
test("failed search, empty evidence and skipped required search are rejected", async () => {
  const search = createSearch({ apiWrapper: { rawResults: async () => { throw Error("offline"); } } });
  const awaited = await search.invoke({ query: "test" });
  assert.throws(() => verifySources([asMessage(awaited)], "Invented market claim", true));
  assert.throws(() => verifySources([asMessage({ results: [] })], "", true));
  assert.throws(() => verifySources([], "Invented market claim", true));
});
