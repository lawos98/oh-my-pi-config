---
name: bruteforce-observability
description: "Allegro only. Investigate BRUTEFORCE payout delays, consumer lag and dashboard discrepancies."
metadata:
  audience: Allegro
  applicability: Useful only at Allegro
---

# Investigate BRUTEFORCE payout delays, consumer lag and dashboard discrepancies

Identify the affected stage and time range. Compare incoming and completed work, backlog age, retries and consumer lag across the same interval. Check whether restarts or dependency latency precede the backlog.

For a panel mismatch, reproduce its variables, filters, step, range and reducer before comparing raw series. Separate missing samples from zero activity. Report the first divergent stage and supporting evidence. Never replay a payment.
