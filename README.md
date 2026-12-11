# Ops HQ Demo

[![CI](https://github.com/marchikx/ops-hq-demo/actions/workflows/ci.yml/badge.svg)](https://github.com/marchikx/ops-hq-demo/actions/workflows/ci.yml)

**Live:** https://marchikx.github.io/ops-hq-demo/

A browser console that runs three failure paths end to end and prints what happened in plain English. Nothing is stubbed in the buttons: each one calls the library code, pinned to its `v1.0.0` tag in `package.json`.

| Button | What runs | What you see |
|---|---|---|
| 1. Fail a webhook | [webhook-relay](https://github.com/marchikx/webhook-relay): signed delivery, retries with backoff | Delivery ends in `dead` and is parked in the dead-letter queue |
| 2. Accept a payment | [stripe-payments-ledger](https://github.com/marchikx/stripe-payments-ledger): accept, queue, worker | `202` on accept, then a separate worker step applies the event |
| 3. Block an LLM call | [llm-guardrails](https://github.com/marchikx/llm-guardrails): daily spend ceiling | The call is refused before any spend is recorded |

![Overview with the three buttons](./docs/screenshots/overview.png)

## What is real and what is sample data

- **Real:** the three buttons. They import the libraries above and run them in your browser, including signature checks.
- **Sample data:** the four figures under the console and the Deliveries, Payments and LLM budget tables. They are fixed values from [`data/seed.json`](./data/seed.json), there is no backend. Every page carries a "Sample data" label.

## Run it

```bash
npm install
npm run dev             # http://localhost:3000
npm run verify          # unit tests and typecheck
npm run test:e2e        # Playwright, against a local build
npm run test:e2e:live   # Playwright, against the GitHub Pages site
```

The Playwright test presses all three buttons and checks the status and the result sentence for each.

## Layout

- `components/IncidentConsole.tsx`: the three buttons and the result panel
- `lib/runtime.ts`: wires the three libraries for the browser
- `lib/mock*.ts`, `data/seed.json`: read-only sample data for the tables
- `e2e/incident.spec.ts`: the end-to-end test

MIT. Questions and bug reports: [open an issue](https://github.com/marchikx/ops-hq-demo/issues).
