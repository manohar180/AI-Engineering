import "dotenv/config";
import assert from "node:assert/strict";
import cases from "./cases.json" with { type: "json" };

for (const scenario of cases) {
  const res = await fetch("http://localhost:" + (process.env.PORT || 3002) + "/interview/evaluate", {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(scenario.body)
  });
  const json = await res.json();
  console.log(scenario.name, res.status, json);
  assert.equal(res.status, scenario.status);
  if (res.ok) {
    assert.deepEqual(Object.keys(json), ["response"]);
    assert.ok(json.response.trim());
    for (const pattern of scenario.match || []) assert.match(json.response, new RegExp(pattern, "i"));
    console.log("Review:", scenario.expect);
  }
}
