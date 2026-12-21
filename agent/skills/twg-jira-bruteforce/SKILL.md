---
name: twg-jira-bruteforce
description: "Allegro only. Read or edit one BRUTEFORCE Jira issue via TWG, or publish an approved issue draft."
metadata:
  audience: Allegro
  applicability: Useful only at Allegro
---

# Read or edit one BRUTEFORCE Jira issue via TWG, or publish an approved issue draft

Use the configured TWG connection. Verify the project and issue key before reading or editing. For an edit, fetch current values and send only the requested fields. For creation, validate the approved draft against available project fields and issue types.

Re-read the result and report the key and changes. If a write times out, reconcile remotely before retrying. Do not bulk-delete. Delete only a single explicitly named Task after confirming its type, target and destructive action with the user.
