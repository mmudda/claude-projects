# 🎯 SE Interview Coach — Powered by Claude

An AI-powered Solutions Engineering interview coach built for the AE → SE transition. Run mock interviews, drill individual questions, build STAR stories from your AE experience, and get scored feedback — all in your terminal.

## Modes

| Mode | Description |
|---|---|
| **Mock Interview** | Full simulated SE interview, one question at a time |
| **Question Drill** | Rapid-fire questions with 1-10 scores and feedback |
| **Story Builder** | Turn your AE deal stories into SE-relevant STAR answers |
| **Tech Explainer Quiz** | Practice explaining APIs, logs, SIEMs to a non-technical buyer |
| **Feedback Mode** | Paste any answer and get a detailed critique |

## Setup

```bash
npm install
export ANTHROPIC_API_KEY=your_key_here
node coach.js
```

## Sample Questions Covered

**Behavioral:**
- "Why SE over AE?"
- "Tell me about a time a deal went technical and how you handled it"
- "Describe your best demo experience"

**Technical:**
- "Explain what an API is to a CFO"
- "Walk me through how you'd architect a log ingestion pipeline"
- "What's the difference between a SIEM and a log management tool?"

**Discovery/Process:**
- "How do you run a technical discovery call?"
- "How do you scope a POC?"
- "How do you handle a customer objection you don't know the answer to?"

## What This Demonstrates

- Multi-turn conversation management
- Role-specific system prompting
- Stateful CLI app with Claude API
- Practical AI tooling for career development
