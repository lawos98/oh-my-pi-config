---
name: tycho-yaml
description: "Allegro only. Create or review Tycho deployment manifests, probes and service-mesh access rules."
metadata:
  audience: Allegro
  applicability: Useful only at Allegro
---

# Create or review Tycho deployment manifests, probes and service-mesh access rules

Compare the target environment with a working sibling manifest. Resolve YAML anchors before reviewing effective resources, ports, service identities and probe paths. Distinguish startup, readiness and liveness behavior.

Match each outbound dependency to the narrowest necessary proxy and access rule. Check caller identity, method and path; do not widen access to fix discovery. Validate the rendered manifest with the project validator. Deployment requires separate authorization.
