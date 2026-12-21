---
name: allegro-observability
description: "Allegro only. Investigate service errors, latency or traffic with Kibana, Trace Finder and VictoriaMetrics."
metadata:
  audience: Allegro
  applicability: Useful only at Allegro
---

# Investigate service errors, latency or traffic with Kibana, Trace Finder and VictoriaMetrics

Establish the environment, service, time zone and incident window. Compare request rate, error ratio and latency against a matching healthy window. Aggregate histogram buckets before calculating percentiles.

Use a representative failing trace to locate the slow or failed span, then correlate its timestamp and request ID with logs. Report observed impact separately from suspected cause. Redact payloads and identifiers; do not change alerts or deployments.
