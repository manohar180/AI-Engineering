import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import cases from "./cases.json" with { type: "json" };
import { createApp } from "../src/app.js";

async function request(body, handler) {
  const server = createApp(handler).listen(0, "127.0.0.1");
  await once(server, "listening");
  try {
    const response = await fetch("http://127.0.0.1:" + server.address().port + "/interview/evaluate", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body)
    });
    return [response.status, await response.json()];
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
}

for (const scenario of cases) {
  test("HTTP contract: " + scenario.name, async () => {
    let calls = 0;
    const [status, json] = await request(scenario.body, async profile => {
      calls++;
      assert.deepEqual(profile, scenario.body);
      return " test provider text ";
    });
    assert.equal(status, scenario.status);
    assert.equal(calls, status === 200 ? 1 : 0);
    if (status === 200) assert.deepEqual(json, { response: "test provider text" });
  });
}
for (const reply of [async () => "  ", async () => { throw Error("private provider detail"); }]) {
  test("HTTP 502 for unusable upstream result", async () => {
    const [status, json] = await request(cases[0].body, reply);
    assert.equal(status, 502);
    assert.ok(json.error && !json.error.includes("private"));
  });
}
