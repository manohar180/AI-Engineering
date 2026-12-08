import test from "node:test";
import assert from "node:assert/strict";
import { createReply } from "../src/service.js";
import cases from "./cases.json" with { type: "json" };

// Exercise the real SDK and agent loop with deterministic provider HTTP responses.
test("provider transport fixture reaches the final text through the production service", async t => {
  process.env.GEMINI_API_KEY = "fixture";
  process.env.GEMINI_MODEL = "gemini-3.5-flash-lite";
  let modelCalls = 0;
  const answer = "Final fixture text";
  const calls = [["get_university_information",{"topic":"examination"}],["get_university_information",{"topic":"fees"}]];
  t.mock.method(globalThis, "fetch", async (input, init) => {
    const url = input.url ?? String(input);
    assert.match(url, /generateContent/);
    modelCalls++;
    const body = JSON.parse(init?.body ?? await input.text());
    if (modelCalls === 2) {
      const results = body.contents.flatMap(m => m.parts).filter(p => p.functionResponse);
      assert.deepEqual(results.map(p => p.functionResponse.name).sort(), calls.map(([name]) => name).sort());
    }
    const parts = modelCalls === 1 ? calls.map(([name, args]) => ({ functionCall: { name, args } })) : [{ text: answer }];
    return Response.json({ candidates: [{ index: 0, content: { role: "model", parts }, finishReason: "STOP" }] });
  });
  assert.equal(await createReply()(cases[3].body), answer);
  assert.equal(modelCalls, 2);
});
