# Webhook dead-letter queue

Webhook failed deliveries enter a dead-letter DLQ/quarantine after retry exhaustion. A delivery is dead_lettered when max attempts are reached, a permanent 4xx failure occurs, repeated 5xx responses continue, or endpoint timeouts exceed the retry policy.

Retries use exponential backoff. The DLQ stores the failed delivery record including event payload, headers, status code, response body, attempts, last_error, delivery id, and timestamp.

```json
{
  "delivery_id":"del_123",
  "event_id":"evt_123",
  "status":"dead_lettered",
  "attempts":12,
  "last_error":"HTTP 500 timeout",
  "payload":{"type":"invoice.paid"}
}
```

## Dashboard, API, and replay

Use the dashboard or `GET /v1/webhook_deliveries?status=dead_lettered` to list, download, or export dead-lettered deliveries.

```bash
curl -X POST https://api.example.com/v1/webhook_deliveries/del_123/replay
```

Manual replay/redeliver/resend creates a new attempt. Consumers must process duplicate event id / message id deliveries idempotently and deduplicate by `event_id` or `delivery_id`.

## Retention, security, signatures, ordering

DLQ records are retained for 30 days, then expire, purge, and delete. Payloads may contain PII/personal data, secrets, and sensitive fields, so records are encrypted, redacted, and privacy controlled per tenant/account/workspace isolation.

Replay generates a new HMAC signature with a fresh timestamp; do not reuse old signature headers. Replayed events may be out of order and ordering is not guaranteed across manual replays.

Alerts and metrics track dead-letter count, failure rate threshold, oldest failed delivery, and dashboard monitoring.
