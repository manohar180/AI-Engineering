import { ChatGoogle } from "@langchain/google";

export function createModel() {
  const { GEMINI_API_KEY: apiKey, GEMINI_MODEL: model } = process.env;
  if (!apiKey || !model) throw new Error("Set GEMINI_API_KEY and GEMINI_MODEL in .env");
  return new ChatGoogle({ model, apiKey, temperature: 0.2, maxRetries: 1 });
}
