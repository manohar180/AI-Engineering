# AI Engineering · Week 1

Six independent JavaScript ES module applications implement the Week 1 backend assignments. Each folder has its own Express server, package manifest and lockfile, environment template, source, tests and Postman guide. [Official instructions and rubric](https://github.com/mrinal1224/L-D_AI-Batch-2028-B/tree/2813468820e40ad0c9d55ec8eb2a47993aca216d/assignments/week-1)

| Folder and setup guide | Main concept | POST endpoint | Port |
| --- | --- | --- | ---: |
| [01-customer-support](01-customer-support/README.md) | Native Gemini SDK and policy context | `/support/reply` | 3001 |
| [02-interview-evaluator](02-interview-evaluator/README.md) | LangChain interview evaluation | `/interview/evaluate` | 3002 |
| [03-career-research](03-career-research/README.md) | Tavily career research agent | `/career/analyze` | 3003 |
| [04-university-helpdesk](04-university-helpdesk/README.md) | University policy lookup | `/helpdesk/chat` | 3004 |
| [05-expense-assistant](05-expense-assistant/README.md) | Four spending and budget tools | `/expenses/chat` | 3005 |
| [06-shopping-advisor](06-shopping-advisor/README.md) | Catalogue tools and market comparisons | `/shopping/chat` | 3006 |

## Run any assignment

Open PowerShell in the parent folder and select one project. For example:

```powershell
cd 01-customer-support
npm.cmd ci
npm.cmd test
Copy-Item .env.example .env
notepad .env
```

Use Node.js 22.13.1 or later in the 22 series. Copy the template once per project. In the assignment folder’s `.env`, replace the value after `GEMINI_API_KEY=` with your Gemini key. Sign in to Google AI Studio, choose **Create API key** and select a project. Set `GEMINI_MODEL` to a model available to that project. [Google AI Studio](https://aistudio.google.com/apikey)

Career research and shopping also need `TAVILY_API_KEY`. Sign in to Tavily, copy your API key and replace the placeholder in those two apps’ `.env` files. You can reuse your keys across assignments. Keep real keys in the ignored `.env` files. [Tavily dashboard](https://app.tavily.com/)

Run `npm.cmd start` in the selected folder. In a second terminal in that same folder, run `npm.cmd run test:live`. Each setup guide includes a Postman URL, JSON body, acceptance scenarios and screenshot placeholders. Stop the server with Ctrl+C.

## Verification

| Command | What it verifies |
| --- | --- |
| `npm.cmd test` | Express validation, response shape, upstream errors and empty replies. Local provider fixtures exercise the installed SDKs. Agent tests execute the registered tools. |
| `npm.cmd run test:live` | Acceptance requests sent to your running server. Review Gemini’s generated replies, actual tool selections and cited evidence. |

Success returns HTTP 200 with one `response` string. Invalid inputs return HTTP 400. Upstream failures return HTTP 502. Live evaluation and submission screenshots require configured provider keys.
