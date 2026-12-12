import { Shell } from "@/components/Shell";
import { IncidentConsole } from "@/components/IncidentConsole";

const REPO = "https://github.com/marchikx";

const paths = [
  {
    button: "1. Fail a webhook",
    lib: "webhook-relay",
    runs: "Queues a signed delivery in the outbox, the worker posts it to a receiver that always answers 503, backs off between attempts and stops after five.",
    ends: "The delivery is marked dead and parked for a person to replay, not dropped.",
    test: "tests/deliveryWorker.test.ts",
    testName: "moves to DLQ after five failed delivery attempts",
  },
  {
    button: "2. Accept a payment",
    lib: "stripe-payments-ledger",
    runs: "Signs a payment_intent.succeeded event, verifies the signature, answers 202 and queues the work; then Stripe’s retry of the same event arrives.",
    ends: "A separate worker step applies the payment; a repeat of the same event id is not applied twice.",
    test: "tests/postgresPaymentStore.integration.test.ts",
    testName: "the same event delivered 5 times at once gets one work item",
  },
  {
    button: "3. Block an LLM call",
    lib: "llm-guardrails",
    runs: "Asks the gate for an expensive model call when today's spend is already near the daily cap, then for a model the price table does not know.",
    ends: "Both calls are refused before any spend is recorded.",
    test: "tests/costGate.test.ts",
    testName: "blocks when daily hard cap would be exceeded",
  },
];

export default function OverviewPage() {
  return (
    <Shell>
      <section className="mb-10 animate-rise">
        <p className="text-xs uppercase tracking-[0.22em] text-accent mb-3">
          Andrii Marchuk · failure console
        </p>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight max-w-2xl leading-tight">
          Press a button. Watch a failure that usually costs money.
        </h1>
        <p className="text-muted mt-3 max-w-2xl text-sm sm:text-base">
          The buttons run real code from my GitHub libraries in your browser.
          Each one walks a failure path end to end and prints the result in
          plain English.
        </p>
      </section>

      <div className="mb-12">
        <IncidentConsole />
      </div>

      <section aria-labelledby="what-runs" className="mb-4">
        <h2 id="what-runs" className="text-lg font-semibold tracking-tight mb-4">
          What each button runs
        </h2>
        <ol className="grid gap-4 md:grid-cols-3">
          {paths.map((p) => (
            <li
              key={p.lib}
              className="rounded-lg border border-border bg-panel/70 p-5 flex flex-col gap-3"
            >
              <p className="text-sm font-medium">{p.button}</p>
              <p className="text-sm text-muted">{p.runs}</p>
              <p className="text-sm">{p.ends}</p>
              <p className="mt-auto text-sm text-muted">
                Tested in CI:{" "}
                <a
                  className="text-accent underline underline-offset-4 hover:text-accent-dim"
                  href={`${REPO}/${p.lib}/blob/main/${p.test}`}
                >
                  “{p.testName}”
                </a>
              </p>
              <a
                className="text-sm text-accent underline underline-offset-4 hover:text-accent-dim"
                href={`${REPO}/${p.lib}`}
              >
                {p.lib} on GitHub
              </a>
            </li>
          ))}
        </ol>
      </section>
    </Shell>
  );
}
