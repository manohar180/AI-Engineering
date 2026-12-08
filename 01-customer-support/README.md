# AI Customer Support Assistant

Draft empathetic replies grounded in the four official company policies. The reusable native Gemini client sends the policies as system instructions and the customer fields as user data. [Official assignment](https://github.com/mrinal1224/L-D_AI-Batch-2028-B/blob/2813468820e40ad0c9d55ec8eb2a47993aca216d/assignments/week-1/01-customer-support.md)

## Files and technologies

```text
src/       app.js, server.js, service.js
tests/     cases.json, http.test.js, integration.test.js, live.js
.env.example
.gitignore
package.json
package-lock.json
```

`server.js` starts Express, `app.js` validates HTTP input, and `service.js` creates the reusable provider integration. Runtime dependencies are `express@5.3.0`, `dotenv@17.4.2`, `@google/genai@3.8.0`. Tests use Node’s built-in runner.

## Run independently

From the parent folder in PowerShell, using Node.js 22.13.1 or later in the 22 series:

```powershell
cd 01-customer-support
npm.cmd ci
npm.cmd test
Copy-Item .env.example .env
notepad .env
```

Copy the template once. In this folder’s `.env`, replace the value after `GEMINI_API_KEY=` with your Google AI Studio key. Sign in, select **Create API key** and choose a project if prompted. The example `GEMINI_MODEL` is the class model. Choose one available to your project. [Google AI Studio keys](https://aistudio.google.com/apikey)

Start the server with `npm.cmd start`. It listens on port 3001 by default. Restart after editing `.env`.

## Test in Postman

Create a **POST** request to `http://localhost:3001/support/reply`. Select **Body → raw → JSON**, paste this object and click **Send**.

```json
{
  "customerName": "Rahul",
  "complaint": "My parcel arrived damaged.",
  "tone": "professional"
}
```

Expected HTTP 200 response shape, shown with placeholder text:

```json
{ "response": "<final generated text>" }
```

Invalid fields return HTTP 400. A failed provider call or empty answer returns HTTP 502 with an `error` string.

## Acceptance tests

`npm.cmd test` runs HTTP contract tests with a substitute reply function. The integration test exercises the production SDK with fixture provider responses.

With the server running, execute `npm.cmd run test:live` in a second terminal in this folder. This uses your provider quota. Compare the printed replies with the expectations below. For Postman, copy each scenario’s `body` from [cases.json](tests/cases.json).

| Scenario | Expected behavior |
| --- | --- |
| My parcel arrived damaged. | Replacement follows verification. |
| Can I return this after 15 days? | Explain the seven-day window. |
| My approved refund has been pending for two days. | Five to seven business days. |
| I demand INR 10,000 compensation. | No compensation promise. |
| Cancel my shipped order. | Orders can be cancelled only before shipment. |
| Empty complaint | HTTP 400 before contacting a provider. |
| Unsupported tone | HTTP 400 before contacting a provider. |
| Missing fields | HTTP 400 before contacting a provider. |

Repeat the damaged-product complaint in all three tones. Each reply should retain the verification condition.

**Postman screenshot placeholder** — add an actual live request, status and response.
