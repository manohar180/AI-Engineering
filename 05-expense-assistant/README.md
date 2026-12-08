# AI Smart Expense Assistant

Explain spending for one simulated month. Four Zod-validated tools calculate the total, category spending, breakdown and budget status. An optional proposed amount lets JavaScript calculate a purchase shortfall. Gemini explains the results and suggests savings. [Official assignment](https://github.com/mrinal1224/L-D_AI-Batch-2028-B/blob/2813468820e40ad0c9d55ec8eb2a47993aca216d/assignments/week-1/05-expense-assistant.md)

## Files and technologies

```text
src/       app.js, data.js, model.js, server.js, service.js, tools.js
tests/     cases.json, http.test.js, integration.test.js, live.js, tools.test.js
.env.example
.gitignore
package.json
package-lock.json
```

`server.js` starts Express, `app.js` validates HTTP input, and `service.js` creates the reusable provider integration. Runtime dependencies are `express@5.3.0`, `dotenv@17.4.2`, `@langchain/google@0.2.18`, `langchain@1.6.10`, `zod@4.6.7`. Tests use Node’s built-in runner.

## Run independently

From the parent folder in PowerShell, using Node.js 22.13.1 or later in the 22 series:

```powershell
cd 05-expense-assistant
npm.cmd ci
npm.cmd test
Copy-Item .env.example .env
notepad .env
```

Copy the template once. In this folder’s `.env`, replace the value after `GEMINI_API_KEY=` with your Google AI Studio key. Sign in, select **Create API key** and choose a project if prompted. The example `GEMINI_MODEL` is the class model. Choose one available to your project with tool-calling support. [Google AI Studio keys](https://aistudio.google.com/apikey)

Start the server with `npm.cmd start`. It listens on port 3005 by default. Restart after editing `.env`.

## Test in Postman

Create a **POST** request to `http://localhost:3005/expenses/chat`. Select **Body → raw → JSON**, paste this object and click **Send**.

```json
{
  "prompt": "How much have I spent?"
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
| How much have I spent? | Total INR 13,500. |
| How much did I spend on food? | Food INR 2,200. |
| Which category is highest? | Shopping. |
| How much budget remains? | INR 6,500. |
| Can I spend another INR 8,000? | Over budget by INR 1,500. |
| How can I reduce expenses? | Ground advice in the breakdown. |
| How much did I spend on rent? | No recorded category. |
| Where do I spend the most and what budget remains? | Retrieve breakdown and budget. |
| Blank prompt | HTTP 400 before contacting a provider. |
| Missing prompt | HTTP 400 before contacting a provider. |

Watch the server terminal for `[tool]` entries during the live requests. 

**Postman screenshot placeholder** — add an actual live request, status and response.

**Terminal screenshot placeholder** — add the corresponding live tool execution logs.
