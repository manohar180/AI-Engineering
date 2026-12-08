import { TavilySearch } from "@langchain/tavily";

export function createSearch(options = {}) {
  if (!options.apiWrapper && !process.env.TAVILY_API_KEY) throw new Error("Set TAVILY_API_KEY in .env");
  return new TavilySearch({
    name: "tavily_search", maxResults: 5, searchDepth: "basic",
    callbacks: [{ handleToolStart() { console.log("[tool] tavily_search"); } }],
    tavilyApiKey: process.env.TAVILY_API_KEY, ...options
  });
}

// Only trust URLs in result records from tool messages in this invocation.
export function verifySources(messages, answer, required) {
  const searches = messages.filter(m => m.type === "tool" && m.name === "tavily_search");
  if (required && !searches.length) throw new Error("Missing research");
  const urls = new Set();
  for (const message of searches) {
    const data = typeof message.content === "string" ? JSON.parse(message.content) : message.content;
    if (!Array.isArray(data.results) || data.error) throw new Error("Search unavailable");
    for (const row of data.results) {
      if (row.content?.trim() && /^https?:\/\//i.test(row.url)) urls.add(row.url);
    }
  }
  const citations = (answer.match(/https?:\/\/[^\s<>()\[\]"]+/gi) || [])
    .map(url => urls.has(url) ? url : url.replace(/[.,;:!?]+$/, ""));
  if (citations.some(url => !urls.has(url))) throw new Error("Unverified link");
  if (searches.length && !urls.size) throw new Error("Insufficient search evidence");
  if (urls.size && !citations.length) {
    return answer + "\n\nSources retrieved:\n" + [...urls].join("\n");
  }
  return answer;
}
