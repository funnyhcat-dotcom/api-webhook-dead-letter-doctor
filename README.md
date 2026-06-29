# api-webhook-dead-letter-doctor

A zero-dependency CLI that audits webhook dead-letter queue documentation.

It checks DLQ/dead-letter behavior, failure criteria, retry policy, stored failed delivery records, dashboard/API access, replay/redelivery flow, idempotency, retention, payload privacy, monitoring, replay signatures, ordering caveats, tenant isolation, examples, and statuses.

## Quick start

```bash
npx api-webhook-dead-letter-doctor docs/webhook-dlq.md
```

## Checks

- dead-letter / DLQ / quarantine definition
- failure criteria and retry exhaustion
- retry/backoff policy
- stored failed payload/headers/errors
- dashboard/API access
- replay/redelivery flow
- idempotency and duplicate handling
- retention/purge
- privacy/security of stored payloads
- alerts/metrics/dashboard
- signatures during replay
- ordering caveats
- tenant/account isolation
- JSON/API examples
- statuses/errors

## CI

```bash
api-webhook-dead-letter-doctor docs/webhook-dlq.md --min-score 85
```

## License

MIT
