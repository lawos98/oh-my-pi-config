---
name: cbs-api-contributor
description: "Allegro only. Change CBS API GraphQL schemas, resolvers, loaders or downstream clients."
metadata:
  audience: Allegro
  applicability: Useful only at Allegro
---

# Change CBS API GraphQL schemas, resolvers, loaders or downstream clients

Start with the schema and existing consumers. Specify nullability, permission checks and downstream failure behavior before implementing the resolver. Preserve request scope when batching and map results back to each requested key.

Test through the GraphQL boundary with missing records, denied access and partial failures. Verify that mutations enforce authorization before side effects and preserve required audit records.
