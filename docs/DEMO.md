# Demo

```bash
node bin/api-webhook-dead-letter-doctor.js examples/good.md --min-score 90
node bin/api-webhook-dead-letter-doctor.js examples/bad.md --expect-fail
node bin/api-webhook-dead-letter-doctor.js examples/good.md --json
```
