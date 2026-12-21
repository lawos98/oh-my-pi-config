---
name: use-metrum
description: "Allegro only. Maintain legacy @allegro/metrum-react-components interfaces."
metadata:
  audience: Allegro
  applicability: Useful only at Allegro
---

# Maintain legacy @allegro/metrum-react-components interfaces

Identify the installed Metrum version and exact import in the consumer. Compare the component documentation and its focused type declaration with a working usage. Do not assume Dune props or events are interchangeable.

Preserve accessible labels, focus handling and callback semantics. Check the affected interaction and its empty or error state. Treat a design-system migration as separate work unless requested.
