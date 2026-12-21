---
name: andamio-migration
description: "Allegro only. Plan or perform an Andamio 9-to-10 or 10-to-11 Kotlin or Java service migration."
metadata:
  audience: Allegro
  applicability: Useful only at Allegro
---

# Plan or perform an Andamio 9-to-10 or 10-to-11 Kotlin or Java service migration

Read the current BOM, JDK, Gradle and Kotlin versions and the approved migration guide. Resolve the matching rewrite recipes from local tooling. Migrate one supported major boundary at a time; isolate toolchain changes from framework changes.

Review recipe output for Spring configuration binding, test clients and Jackson imports. Compare serialized requests, responses and persisted fixtures before and after the migration, including nulls, dates and unknown fields. Run the affected contract checks and report unresolved incompatibilities.
