#!/usr/bin/env node
/**
 * log-analyzer/analyze.js
 * Claude-powered log analysis CLI
 * Usage: node analyze.js --file <path> | node analyze.js --interactive
 */

import Anthropic from "@anthropic-ai/sdk";
import fs from "fs";
import path from "path";
import readline from "readline";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `You are an expert Site Reliability Engineer and observability specialist with deep knowledge of:
- AWS CloudTrail log formats and error codes
- Sumo Logic log ingestion pipelines, HTTP sources, and hosted collectors
- SNS/SQS delivery failure patterns
- AWS IAM permission errors (AccessDenied, UnauthorizedAccess)
- S3 event notification and bucket policy issues

When given raw log data, you will:
1. Identify the root cause of any errors or anomalies
2. List affected AWS resources (ARNs, bucket names, topic names)
3. Provide 3-5 concrete remediation steps in priority order
4. Suggest a Sumo Logic query to further investigate
5. Note any timestamp discrepancies or data gaps

Format your response as a structured report. Be precise and technical. If logs are healthy, confirm that clearly.`;

const FEW_SHOT_EXAMPLES = [
  {
    role: "user",
    content: `Analyze this log:\n{"errorCode":"AccessDenied","errorMessage":"User: arn:aws:iam::123456789:role/SumoRole is not authorized to perform: s3:GetObject","eventName":"GetObject","requestParameters":{"bucketName":"my-cloudtrail-bucket"}}`,
  },
  {
    role: "assistant",
    content: `🔍 Log Analysis Report
─────────────────────────────
❌ Root Cause: IAM permission error — SumoRole lacks s3:GetObject on the CloudTrail bucket

📋 Affected Resources:
   - IAM Role: arn:aws:iam::123456789:role/SumoRole
   - S3 Bucket: my-cloudtrail-bucket
   - Event: GetObject (CloudTrail log retrieval)

🛠  Recommended Actions:
   1. Add s3:GetObject to the SumoRole IAM policy for the CloudTrail bucket
   2. Verify the bucket policy allows the SumoRole principal
   3. Check if a Service Control Policy (SCP) is blocking S3 access
   4. Re-test log ingestion after policy update

🔎 Sumo Logic Query:
   _sourceCategory=aws/cloudtrail | where errorCode="AccessDenied" | count by errorMessage, userIdentity_arn`,
  },
];

async function analyzeLogs(logContent) {
  console.log("\n⏳ Analyzing logs with Claude...\n");

  const messages = [
    ...FEW_SHOT_EXAMPLES,
    {
      role: "user",
      content: `Analyze these logs:\n\n${logContent}`,
    },
  ];

  const response = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1024,
    system: SYSTEM_PROMPT,
    messages,
  });

  const result = response.content[0].text;
  console.log(result);
  console.log("\n─────────────────────────────");
  console.log(
    `📊 Tokens used: ${response.usage.input_tokens} in / ${response.usage.output_tokens} out`
  );
}

async function interactiveMode() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  console.log("🤖 Claude Log Analyzer — Interactive Mode");
  console.log('Paste your logs below and press Enter twice (or type "exit"):\n');

  let logBuffer = [];

  rl.on("line", async (line) => {
    if (line === "exit") {
      rl.close();
      process.exit(0);
    }
    if (line === "" && logBuffer.length > 0) {
      rl.pause();
      await analyzeLogs(logBuffer.join("\n"));
      logBuffer = [];
      console.log("\nPaste more logs or type 'exit':\n");
      rl.resume();
    } else {
      logBuffer.push(line);
    }
  });
}

async function main() {
  const args = process.argv.slice(2);

  if (!process.env.ANTHROPIC_API_KEY) {
    console.error("❌ ANTHROPIC_API_KEY not set.");
    process.exit(1);
  }

  if (args.includes("--interactive")) {
    await interactiveMode();
  } else if (args.includes("--file")) {
    const fileIndex = args.indexOf("--file") + 1;
    const filePath = args[fileIndex];
    if (!filePath || !fs.existsSync(filePath)) {
      console.error(`❌ File not found: ${filePath}`);
      process.exit(1);
    }
    const content = fs.readFileSync(filePath, "utf-8");
    await analyzeLogs(content);
  } else if (!process.stdin.isTTY) {
    // Piped input
    let piped = "";
    process.stdin.on("data", (chunk) => (piped += chunk));
    process.stdin.on("end", () => analyzeLogs(piped));
  } else {
    console.log("Usage:");
    console.log("  node analyze.js --file <path>");
    console.log("  node analyze.js --interactive");
    console.log("  cat logs.json | node analyze.js");
  }
}

main().catch(console.error);
