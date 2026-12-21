---
name: kotlin-spring-hexagonal-service
description: "Allegro only. Implement Kotlin Spring services using Allegro hexagonal architecture, MongoDB and Kotest conventions."
metadata:
  audience: Allegro
  applicability: Useful only at Allegro
---

# Implement Kotlin Spring services using Allegro hexagonal architecture, MongoDB and Kotest conventions

Trace a comparable use case from transport to application port, domain logic and adapter. Validate request shape at the boundary and enforce business invariants in domain types. Keep Spring, HTTP and MongoDB representations in adapters.

Use the existing MongoOperations and REST client conventions. Guard concurrent state transitions with an expected-state predicate and inspect the write result. Exercise domain decisions in focused tests and check mapping and failure behavior at adapter boundaries.
