# MoodboardAI — Vibecoding AI Tool

MoodboardAI is a learning prototype that turns creative briefs into practical
design foundations. It explores how AI can assist with visual direction, color
palettes, typography, CSS variables, product documentation, and specialized
business-agent workflows.

This repository is part of The Hacking Project's **Discovering AI and Large
Language Models** curriculum. It records the project decisions, prompts, agent
designs, experiments, and technical exercises completed throughout the course.

## Current Features

- Creative brief analysis and visual keyword extraction.
- Color palette, typography, and style suggestions.
- Reusable prompts for HTML, Rails, and user stories.
- A documented Founder OS with six specialized business skills and agents.
- A Founder OS orchestrator with routing, approvals, handoffs, and a Sales
  evaluator/optimizer loop.
- Local memory experiments using an Obsidian-compatible vault.
- Reproducible agent simulations and execution evidence.
- A complete JavaScript debugging, refactoring, and linting exercise.

## Repository Structure

```text
vibecoding-ia-tool/
├── debugging/          JavaScript debugging and linting exercise
├── docs/               Personas, user stories, agent cards, and documentation
├── evidence/runs/      Reproducible experiment and agent execution reports
├── founder_os/         Founder OS skills, orchestrator, and workflows
├── prompts/            Prompt templates and prompting guidelines
├── specs/              Product requirements and specifications
├── vault/              Local memory notes used by learning experiments
├── Ideas.md            Initial product ideas
└── README.md           Project overview and usage instructions
```

## Debugging Project — THP-MOD-006

The [`debugging/`](debugging/) exercise demonstrates a complete code-cleanup
workflow:

1. Reproduce a JavaScript `TypeError` caused by calling `reduce` on an
   `undefined` value.
2. Read the stack trace and isolate the invalid student record.
3. Validate missing or empty grade arrays.
4. Refactor calculation, validation, and presentation into focused functions.
5. Check the final code with ESLint.

### Debugging Files

- [`bugged.js`](debugging/bugged.js): corrected and refactored average calculator.
- [`bug_report.md`](debugging/bug_report.md): investigation, diagnosis, fix, and
  refactoring report.
- [`eslint.config.mjs`](debugging/eslint.config.mjs): ESLint flat configuration.
- [`package.json`](debugging/package.json): local scripts and development
  dependencies.

### Run the Exercise

Requirements: Node.js and npm.

```bash
git clone git@github.com:GamePartsOnline/vibecoding-ia-tool.git
cd vibecoding-ia-tool/debugging
npm install
npm run start
npm run lint
```

`npm run start` executes the corrected average calculator. `npm run lint` should
complete without errors.

## Founder OS Skills and Agents

MoodboardAI includes a simulated, version-controlled business team:

- Six reusable skills in [`founder_os/skills/`](founder_os/skills/): Product
  Brief, SEO Research, Prospecting, Sales Copy, Admin Sandbox, and Learning Coach.
- Six agent cards in [`docs/agent-cards/`](docs/agent-cards/): Code/Product,
  SEO/Market, Prospecting, Mail/Sales, Admin/Accounting, and Learning Coach.
- An [`agent simulation protocol`](docs/agent-simulation.md) covering
  instructions, authorization levels, and tests.
- An [`agent/skill/tool matrix`](docs/agent-skill-tool-matrix.md) covering
  memory, risks, and approval requirements.
- Verifiable local execution reports in [`evidence/runs/`](evidence/runs/).

All external integrations are simulated. Outputs remain local drafts. Persistent
writes, publication, external contact, and financial operations require explicit
human approval.

### Founder OS v1 Orchestration

- [`Orchestrator agent`](founder_os/orchestrator/AGENT.md): agent registry,
  handoff contract, authorization levels, final synthesis, and stop rules.
- [`Routing rules`](docs/routing-rules.md): request-to-agent decision grid and
  multi-agent recipes.
- [`Web-offer workflow`](founder_os/workflows/prospect-web-offer.md): Product and
  SEO parallel drafts, Sales handoff, evaluator/optimizer loop, and human gate.
- [`Reference run`](evidence/runs/day-3-orchestration.md): complete dry-run for an
  artisan requesting a showcase website focused on quote requests.
- [`Setup`](docs/orchestration-setup.md): local stack, automated protocol,
  simulated components, and next n8n iteration.

## Learning Log

- **2026-08-11 — THP-005:** documented and validated the MoodboardAI Founder OS
  business-agent team.
- **2026-08-25 — THP-MOD-006:** reproduced and fixed a JavaScript error,
  refactored the solution, added ESLint, and documented the debugging process.
- **2026-08-25 — Founder OS v1:** documented a three-agent web-offer workflow,
  approvals, evidence, and a Sales evaluator/optimizer loop.

## Repository

[GamePartsOnline/vibecoding-ia-tool](https://github.com/GamePartsOnline/vibecoding-ia-tool)
