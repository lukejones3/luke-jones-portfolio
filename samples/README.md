# Project samples

A lot of the things I build are private, either because they work with my own data or because the application isn't ready to distribute. I still want somebody to be able to understand the work and inspect something concrete.

These are small, standalone examples of the underlying engineering decisions. I use fictional records throughout. They are not copies of private application source, production security demonstrations, model accuracy evaluations or client work.

## Run them

Requires Node.js 20+; no dependencies, accounts or credentials.

```sh
node --input-type=module -e "import {verifySamples} from './public/samples/examples.mjs'; for (const x of verifySamples()) console.log(x.id, x.checks)"
```

For the interactive browser version, from the repository root:

```sh
python -m http.server 8000 --directory public
```

Open http://localhost:8000/samples/. Each example displays its input, result and checks. [Read the source](../public/samples/examples.mjs) or [view the browser file](../public/samples/index.html).

## What these cover

| Project | Example | Actual project |
| --- | --- | --- |
| Lander app | Failed ingestion retains the previous published snapshot | [Public data backend](https://github.com/lukejones3/job-market-analytics) |
| Wyloc | Local masking and approved restoration | Private gateway; [portfolio case study](../lib/projects.ts) |
| Wyloc demo | Reject unknown request shape before dispatch | Private real-gateway evaluation requires a signed release and review |
| Wyloc site | Distinguish demonstrated and unverified capabilities | Private product presentation site |
| Human Repo | Scoped, date-bounded retrieval of original records | Private personal data system; [Memory Authority](https://github.com/lukejones3/memory-authority) is public |
| Model 7 | Exclude future observations and late-ingested data from a historical feature | Private basketball research and data infrastructure |
| Metronome | Evidence-based case closure and idempotent event handling | Private workflow platform |
| Plumus | Find missing requirements despite an agent's success claim | Private coding-agent supervisor |
| Echoes of Nostalgia | Consent and approval checks before publication | Private media site and submission backend |
| Locomotive Mobile | Idempotent fictional pack purchase and inventory update | Private football game development build |
| Mentrocidus | Example research plan with controls and multiple seeds | Planning scaffold; no simulator or research result claimed |

## Actual public engineering work

If you want to inspect the real implementation instead of small examples, start with:

- [Memory Authority](https://github.com/lukejones3/memory-authority) — actual evidence compiler, tests, evaluation methodology and synthetic live demo.
- [Lander data platform](https://github.com/lukejones3/job-market-analytics) — ingestion, PostgreSQL, dbt, Airflow and FastAPI. Source-available license applies.
- [Life Topology Lab](https://github.com/lukejones3/life-topology-lab) — research methods and public-safe synthetic display data.
- [Life Control Plane](https://github.com/lukejones3/life-control-plane) — synthetic frontend and local workflows.

## Scope

These examples are intentionally small enough to read in a few minutes. The fixture checks are tests of the examples themselves. They are not evidence that the corresponding private projects are production-ready or that any live AI model achieved an accuracy score.
