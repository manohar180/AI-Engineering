# AI Shopping Advisor and Market Comparison Agent

Help shoppers find available products and compare offers. Three custom tools handle product lookup, inclusive budget and RAM filtering, and stock. The filter can price a bundle using previously selected items. Tavily supplies external evidence for requested comparisons. The service checks citations against retrieved URLs. [Official assignment](https://github.com/mrinal1224/L-D_AI-Batch-2028-B/blob/2813468820e40ad0c9d55ec8eb2a47993aca216d/assignments/week-1/06-shopping-advisor.md)

## Files and technologies

```text
src/       app.js, data.js, model.js, research.js, server.js, service.js, tools.js
tests/     cases.json, http.test.js, integration.test.js, live.js, research.test.js, tools.test.js
.env.example
.gitignore
package.json
package-lock.json
```

`server.js` starts Express, `app.js` validates HTTP input, and `service.js` creates the reusable provider integration. Runtime dependencies are `express@5.3.0`, `dotenv@17.4.2`, `@langchain/google@0.2.18`, `langchain@1.6.10`, `zod@4.6.7`, `@langchain/tavily@1.2.1`. Tests use Node’s built-in runner.

## Run independently

From the parent folder in PowerShell, using Node.js 22.13.1 or later in the 22 series:

```powershell
cd 06-shopping-advisor
npm.cmd ci
npm.cmd test
Copy-Item .env.example .env
notepad .env
```

Copy the template once. In this folder’s `.env`, replace the value after `GEMINI_API_KEY=` with your Google AI Studio key. Sign in, select **Create API key** and choose a project if prompted. The example `GEMINI_MODEL` is the class model. Choose one available to your project with tool-calling support. [Google AI Studio keys](https://aistudio.google.com/apikey)

Sign in to Tavily, copy your API key, and replace the value after `TAVILY_API_KEY=` in the same `.env`. [Tavily dashboard](https://app.tavily.com/)

Start the server with `npm.cmd start`. It listens on port 3006 by default. Restart after editing `.env`.

## Test in Postman

Create a **POST** request to `http://localhost:3006/shopping/chat`. Select **Body → raw → JSON**, paste this object and click **Send**.

```json
{
  "prompt": "Price of MacBook Air?"
}
```

Expected HTTP 200 response shape, shown with placeholder text:

```json
{ "response": "<final generated text>" }
```

Invalid fields return HTTP 400. A failed provider call or empty answer returns HTTP 502 with an `error` string.

## Acceptance tests

`npm.cmd test` runs HTTP contract tests with a substitute reply function. The integration test exercises the production SDK with fixture provider responses. It runs the real agent loop with scripted tool selections.

With the server running, execute `npm.cmd run test:live` in a second terminal in this folder. This uses your provider quota. Compare the printed replies with the expectations below. For Postman, copy each scenario’s `body` from [cases.json](tests/cases.json).

| Scenario | Expected behavior |
| --- | --- |
| Price of MacBook Air? | Store price INR 90,000. No web search. |
| Laptops under or equal to INR 60,000? | List Lenovo, ASUS and Dell with stock. |
| Is Dell Inspiron available? | Out of stock. |
| Recommend an available 16GB laptop within INR 60,000 | ASUS, with Dell unavailable. |
| Compare ASUS Vivobook with online prices | Use internal and external tools, cite sources and discuss model uncertainty. |
| Laptop and accessories within INR 60,000 | Show an in-stock bundle within the combined limit. |
| What is an operating system? | Direct model explanation without tools. |
| Blank prompt | HTTP 400 before contacting a provider. |
| Missing prompt | HTTP 400 before contacting a provider. |

Watch the server terminal for `[tool]` entries during the live requests. Open the cited pages and confirm that they support the claims.

**Postman screenshot placeholder** — add an actual live request, status and response.

**Terminal screenshot placeholder** — add the corresponding live tool execution logs.
