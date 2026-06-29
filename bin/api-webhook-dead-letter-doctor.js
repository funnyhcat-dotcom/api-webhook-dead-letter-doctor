#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { auditWebhookDeadLetterDocs, formatReport, parseArgs } from '../src/index.js';
const help=`api-webhook-dead-letter-doctor

Audit webhook dead-letter docs for DLQ behavior, failure criteria, retries, failed payload records, replay, idempotency, retention, privacy, signatures, ordering, and alerts.

Usage:\n  api-webhook-dead-letter-doctor <file.md> [--min-score 80] [--json] [--expect-fail]\n`;
try{const args=parseArgs(process.argv.slice(2));if(args.help){console.log(help);process.exit(0)}if(!args.file)throw new Error('Missing file. Run with --help for usage.');const report=auditWebhookDeadLetterDocs(readFileSync(args.file,'utf8'),{minScore:args.minScore});if(args.json)console.log(JSON.stringify(report,null,2));else console.log(formatReport(report));process.exit((args.expectFail?!report.passed:report.passed)?0:1)}catch(e){console.error(`api-webhook-dead-letter-doctor: ${e.message}`);process.exit(2)}
