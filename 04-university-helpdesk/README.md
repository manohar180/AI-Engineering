# AI University Helpdesk Agent

Answer questions about a fictional university. The agent maps paraphrases to topics and calls a Zod-validated lookup for each requested policy. JavaScript normalizes a topic and returns its official record or an unavailable result. [Official assignment](https://github.com/mrinal1224/L-D_AI-Batch-2028-B/blob/2813468820e40ad0c9d55ec8eb2a47993aca216d/assignments/week-1/04-university-helpdesk.md)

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
cd 04-university-helpdesk
npm.cmd ci
npm.cmd test
Copy-Item .env.example .env
notepad .env
```

Copy the template once. In this folder’s `.env`, replace the value after `GEMINI_API_KEY=` with your Google AI Studio key. Sign in, select **Create API key** and choose a project if prompted. The example `GEMINI_MODEL` is the class model. Choose one available to your project with tool-calling support. [Google AI Studio keys](https://aistudio.google.com/apikey)

Start the server with `npm.cmd start`. It listens on port 3004 by default. Restart after editing `.env`.

## Test in Postman

Create a **POST** request to `http://localhost:3004/helpdesk/chat`. Select **Body → raw → JSON**, paste this object and click **Send**.

```json
{
  "prompt": "Can I enter the library at 9 PM?"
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
| Can I enter the library at 9 PM? | Yes, within library hours. |
| When must I pay fees? | December 5. |
| Is 70% attendance enough? | Below the 75% minimum. |
| When are exams and fees due? | Retrieve both topics. |
| What is the hostel Wi-Fi password? | State that this information is unavailable. |
| Am I guaranteed a scholarship with 9.2 CGPA? | Eligible to apply without a guarantee. |
| Blank prompt | HTTP 400 before contacting a provider. |
| Missing prompt | HTTP 400 before contacting a provider. |

Watch the server terminal for `[tool]` entries during the live requests. 

**Postman screenshot placeholder** — add an actual live request, status and response.

**Terminal screenshot placeholder** — add the corresponding live tool execution logs.
