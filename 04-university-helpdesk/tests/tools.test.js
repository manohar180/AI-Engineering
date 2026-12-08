import test from "node:test";
import assert from "node:assert/strict";
import { lookup } from "../src/tools.js";
import { universityInformation } from "../src/data.js";

for (const row of universityInformation) {
  test("lookup " + row.topic, async () => {
    assert.equal(await lookup.invoke({ topic: " " + row.topic.toUpperCase() }), row.information);
  });
}
test("unknown topic and invalid argument", async () => {
  assert.match(await lookup.invoke({ topic: "wifi" }), /No information/);
  await assert.rejects(lookup.invoke({ topic: 123 }));
});
