import express from "express";

export function createApp(reply) {
  const app = express();
  app.use(express.json());
  app.post("/interview/evaluate", async (req, res) => {
    const input = req.body ?? {};
    const profile = {};
    for (const field of ["topic","difficulty","question","candidateAnswer"]) {
      if (typeof input[field] !== "string" || !input[field].trim()) {
        return res.status(400).json({ error: field + " must be a non-empty string." });
      }
      profile[field] = input[field].trim();
    }

    try {
      const result = await reply(profile);
      if (typeof result !== "string" || !result.trim()) throw new Error("Empty answer");
      res.json({ response: result.trim() });
    } catch {
      res.status(502).json({ error: "Model request failed. Check provider configuration and retry." });
    }
  });
  app.use((error, req, res, next) => {
    res.status(error.status || 500).json({ error: "Unable to read request." });
  });
  return app;
}
