# 📚 Prompt Library — Claude Prompt Engineering Templates

A curated collection of production-ready prompt templates for support engineering, solutions engineering, and observability workflows.

## What's Inside

### 🛠 Support & Troubleshooting
- `support/diagnose-customer-issue.md` — Diagnose customer-reported issues from symptom description
- `support/draft-customer-response.md` — Write empathetic, technical customer-facing replies
- `support/root-cause-summary.md` — Summarize a troubleshooting thread into a clean RCA

### 🔭 Observability & Logs
- `observability/sumo-query-builder.md` — Natural language → Sumo Logic query
- `observability/cloudtrail-analyzer.md` — Analyze CloudTrail events for anomalies
- `observability/alert-explainer.md` — Explain what a triggered alert means in plain English

### 🤝 SE & Sales Engineering
- `se/discovery-questions.md` — Generate tailored discovery questions from customer context
- `se/poc-plan-builder.md` — Draft a POC success criteria doc
- `se/objection-handler.md` — Handle common technical objections with evidence

## Prompt Engineering Patterns Used

| Pattern | Description | Example Prompt |
|---|---|---|
| **Role prompting** | Give Claude a specific expert persona | `cloudtrail-analyzer.md` |
| **Few-shot** | Include input/output examples | `sumo-query-builder.md` |
| **Chain-of-thought** | Ask Claude to reason step by step | `diagnose-customer-issue.md` |
| **Output formatting** | Specify exact output structure | `draft-customer-response.md` |
| **Constrained output** | Limit length, tone, or format | `root-cause-summary.md` |

## How to Use These Prompts

Each template has:
- **System prompt** — Sets Claude's role and behavior
- **User prompt template** — Fill in `{{variables}}`
- **Example** — A real input/output pair
- **Tips** — What to tweak for different scenarios

## Quick Start

```javascript
import Anthropic from "@anthropic-ai/sdk";
import fs from "fs";

const client = new Anthropic();
const template = fs.readFileSync("./observability/cloudtrail-analyzer.md", "utf-8");

// Parse system prompt and user template from the markdown
// (each template file has clear delimiters)
```

See `utils/prompt-runner.js` for a simple template runner.
