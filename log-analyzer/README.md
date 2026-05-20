# 🔍 Log Analyzer — Claude-Powered

Paste raw Sumo Logic, CloudTrail, or SNS logs and get instant AI-powered diagnosis: root cause, affected resources, and recommended next steps.

## Features

- Detects CloudTrail errors (AccessDenied, NoSuchKey, throttling)
- Identifies SNS/SQS delivery failures
- Parses timestamp discrepancies
- Recommends Sumo Logic queries to dig deeper
- Supports multi-line log dumps

## Setup

```bash
npm install
export ANTHROPIC_API_KEY=your_key_here
node analyze.js
```

## Usage

```bash
# Analyze a log file
node analyze.js --file ./sample-logs/cloudtrail-error.json

# Pipe logs directly
cat my-logs.json | node analyze.js

# Interactive mode
node analyze.js --interactive
```

## Sample Output

```
🔍 Log Analysis Report
─────────────────────────────
❌ Root Cause: SNS subscription delivery failure
   Topic ARN: arn:aws:sns:us-east-1:123456789:cloudtrail-logs
   Reason: HTTP endpoint returned 403 — likely expired Sumo Logic token

📋 Affected Resources:
   - S3 Bucket: my-cloudtrail-bucket
   - SNS Topic: cloudtrail-logs
   - HTTP Source: https://endpoint.collection.sumologic.com/...

🛠  Recommended Actions:
   1. Rotate the Sumo Logic HTTP Source URL
   2. Re-subscribe the SNS topic to the new endpoint
   3. Verify S3 bucket policy allows SNS delivery

🔎 Sumo Logic Query:
   _sourceCategory=cloudtrail | where status_code=403
```

## Project Structure

```
log-analyzer/
├── analyze.js          # CLI entry point
├── prompts/
│   ├── system.txt      # System prompt for log analysis
│   └── few-shot.json   # Few-shot examples
├── parsers/
│   ├── cloudtrail.js   # CloudTrail log parser
│   └── sns.js          # SNS/SQS log parser
├── sample-logs/
│   ├── cloudtrail-error.json
│   └── sns-delivery-failure.json
└── README.md
```
