import test from "node:test";
import assert from "node:assert/strict";
import { createReply } from "../src/service.js";
import cases from "./cases.json" with { type: "json" };

// Exercise the real SDK with deterministic provider HTTP responses.
test("provider transport fixture reaches the final text through the production service", async t => {
  process.env.GEMINI_API_KEY = "fixture";
  process.env.GEMINI_MODEL = "gemini-3.5-flash-lite";
  let modelCalls = 0;
  const answer = "Final fixture text";
  t.mock.method(globalThis, "fetch", async (input, init) => {
    const url = input.url ?? String(input);
    assert.match(url, /generateContent/);
    modelCalls++;
    const parts = [{ text: answer }];
    return Response.json({ candidates: [{ index: 0, content: { role: "model", parts }, finishReason: "STOP" }] });
  });
  assert.equal(await createReply()(cases[0].body), answer);
  assert.equal(modelCalls, 1);
});
