#!/usr/bin/env node
/**
 * se-interview-prep/coach.js
 * AI-powered SE interview coach for AE → SE transition
 * Usage: node coach.js
 */

import Anthropic from "@anthropic-ai/sdk";
import readline from "readline";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `You are an expert Solutions Engineering interview coach with 15 years of experience at companies like Salesforce, Datadog, Sumo Logic, Snowflake, and Palo Alto Networks. You specialize in helping Account Executives transition into SE roles.

You conduct realistic SE interview simulations and give brutally honest, actionable feedback.

Your coaching covers:
- Technical discovery question frameworks (MEDDIC, SPIN, Command of the Message)
- Demo delivery and storytelling ("show the pain before the pill")
- Technical objection handling
- Architecture whiteboarding explanations
- POC scoping and success criteria
- Translating AE deal experience into SE narratives ("I've supported 40+ enterprise deals...")
- Behavioral questions with SE-specific framing (STAR format)

Interview modes you can run:
1. MOCK_INTERVIEW — Conduct a full simulated SE interview, one question at a time, then give overall feedback
2. QUESTION_DRILL — Give the user one SE interview question, evaluate their answer, repeat
3. STORY_BUILDER — Help craft STAR stories from AE experience that resonate for SE roles
4. TECH_EXPLAINER — Quiz the user on explaining technical concepts simply (cloud, APIs, logs, SIEMs)
5. FEEDBACK — Paste an answer and get detailed critique

Always be direct. Point out weak answers. When an answer is good, say why specifically.
At the end of each drill, give a score (1-10) with justification.`;

const MODES = {
  1: "MOCK_INTERVIEW",
  2: "QUESTION_DRILL",
  3: "STORY_BUILDER",
  4: "TECH_EXPLAINER",
  5: "FEEDBACK",
};

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const ask = (q) => new Promise((res) => rl.question(q, res));

let history = [];

async function chat(userMessage) {
  history.push({ role: "user", content: userMessage });

  const response = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1024,
    system: SYSTEM_PROMPT,
    messages: history,
  });

  const reply = response.content[0].text;
  history.push({ role: "assistant", content: reply });

  return reply;
}

function printDivider() {
  console.log("\n" + "─".repeat(56) + "\n");
}

async function main() {
  if (!process.env.ANTHROPIC_API_KEY) {
    console.error("❌ ANTHROPIC_API_KEY not set.");
    process.exit(1);
  }

  console.clear();
  console.log("╔══════════════════════════════════════════════════════╗");
  console.log("║       🎯  SE Interview Coach — Powered by Claude      ║");
  console.log("║           AE → SE Transition Specialist               ║");
  console.log("╚══════════════════════════════════════════════════════╝\n");

  console.log("Choose a mode:");
  console.log("  1. Mock Interview      — Full simulated SE interview");
  console.log("  2. Question Drill      — One question at a time with scores");
  console.log("  3. Story Builder       — Craft STAR stories from your AE background");
  console.log("  4. Tech Explainer Quiz — Practice explaining tech concepts simply");
  console.log("  5. Feedback Mode       — Paste your answer, get critique\n");

  const modeChoice = await ask("Select mode (1-5): ");
  const mode = MODES[modeChoice.trim()];

  if (!mode) {
    console.log("Invalid choice. Starting Question Drill.");
  }

  printDivider();

  const selectedMode = mode || "QUESTION_DRILL";
  console.log(`Starting: ${selectedMode}\n`);

  // Initial prompt to set the mode
  const initPrompt = `Start a ${selectedMode} session. My background: I'm currently an Account Executive with experience in enterprise SaaS sales. I've been involved in technical calls, worked with SEs on deals, and I'm transitioning into an SE role. My target companies are in the observability/security space (Sumo Logic, Datadog, Splunk, etc). Begin.`;

  const intro = await chat(initPrompt);
  console.log("Coach:", intro);

  // Main conversation loop
  while (true) {
    printDivider();
    const userInput = await ask("You: ");

    if (
      userInput.toLowerCase() === "exit" ||
      userInput.toLowerCase() === "quit"
    ) {
      console.log(
        "\nCoach: Great session. Keep practicing. You've got this. 💪\n"
      );
      rl.close();
      break;
    }

    if (userInput.toLowerCase() === "score") {
      const scoreResponse = await chat(
        "Give me a score for this session so far (1-10) with specific feedback on what I did well and what I need to work on."
      );
      console.log("\nCoach:", scoreResponse);
      continue;
    }

    const response = await chat(userInput);
    console.log("\nCoach:", response);
  }
}

main().catch(console.error);
