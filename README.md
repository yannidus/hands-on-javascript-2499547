# AI Business Development Agency

A multi-agent system that helps overlooked, high-potential small businesses
gain access to strategic partnerships, enterprise customers, investors,
suppliers, and growth opportunities — through research, relationship
building, and strategic introductions.

Six AI agents, each with a clearly defined role, inputs, outputs, KPIs, and
handoff process, run in sequence to turn a client intake into a full growth
report. See [`docs/agency-design.md`](docs/agency-design.md) for the complete
design: every agent's contract and the reasoning behind the pipeline.

## Pipeline

1. **Intake & Profiling Agent** — builds a structured Client Profile
2. **Market Research Agent** — finds candidate partners, customers,
   investors, and suppliers
3. **Opportunity Qualification Agent** — scores and ranks them
4. **Outreach Strategy Agent** — designs the approach for each one worth
   pursuing
5. **Introduction & Matchmaking Agent** — drafts ready-to-send introductions
6. **Relationship Nurture Agent** — tracks responses and recommends next
   steps

An Orchestrator runs the pipeline end-to-end and assembles everything into a
single **Client Growth Report**.

## Setup

```bash
npm install
cp .env.example .env
# edit .env: set ANTHROPIC_API_KEY, ADMIN_EMAIL and ADMIN_PASSWORD
```

Leave `ANTHROPIC_API_KEY` unset (or set `MOCK_AI=1`) to try everything in
**demo mode**, where the agents return sample output instead of calling the API.

## Web app: team report builder

```bash
npm start            # http://localhost:3000
```

People sign in and build Client Growth Reports from a form. While a report
builds you can watch each agent finish; when it's done you can read it in the
browser, download Markdown or JSON, or print to PDF.

Only people with an account can get in. On first start, the app creates an
admin from `ADMIN_EMAIL` / `ADMIN_PASSWORD`. The admin then adds people on the
**Team** page with one of three roles:

| Role   | Can do |
|--------|--------|
| admin  | Everything, including adding/removing people and changing roles |
| member | Build reports; rebuild or delete their own |
| viewer | Read and download reports only |

Everyone with access sees all of the team's reports. Users, reports, and
password hashes are stored as JSON files in `data/` (set `DATA_DIR` to move
it). Sign-ins are kept in memory, so restarting the server signs everyone
out. Set `NODE_ENV=production` and serve it over HTTPS when you deploy it.

## Command line

```bash
npm run report                                   # uses the example intake
node src/index.js path/to/your-client-intake.json
```

This writes the report to `output/client-growth-report.json`.

## Project layout

```
src/
  claudeClient.js        Thin wrapper around the Anthropic SDK
  orchestrator.js         Runs all six agents in sequence, logs KPIs
  index.js                CLI entry point
  mockResponses.js        Sample agent output for demo mode
  web/
    server.js              Web app: sign-in, roles, report jobs, exports
    store.js               Users and reports (JSON files)
    markdown.js            Markdown export
    public/                Browser UI
  agents/
    baseAgent.js           Shared agent behavior
    intakeAgent.js
    marketResearchAgent.js
    qualificationAgent.js
    outreachStrategyAgent.js
    introductionAgent.js
    relationshipNurtureAgent.js
examples/
  sample-client-intake.json
docs/
  agency-design.md         Full design spec for every agent
```
