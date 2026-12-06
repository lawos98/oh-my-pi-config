---
name: research-writing
description: "Write or save a source-backed research report, decision brief, or findings handoff from evidence already gathered or from a requested investigation. Use when asked to document findings, save research, or produce a report. Not for application edits, publication, or automatic memory writes."
---

# Research writing

Research can be read-only with respect to the subject and still produce a report. Write only when the user requests an artifact or explicitly invokes the research-report command; an audit explicitly requested as read-only stays in chat.

## Gather and sort evidence

- Identify the question, intended reader and decision. Reuse evidence from the current conversation. For missing evidence, apply only the relevant existing research skill; do not restart an investigation that already answers the question.
- Keep an evidence table in working context: claim, primary source or local artifact and location, observed date/version, and what the evidence does not establish. Distinguish direct observations, source claims, inferences and unresolved points. Do not treat repeated copies of one claim as corroboration.
- Cite sources in the report, not in agent instructions. Prefer stable revision, section, line or timestamp anchors where available. Do not cite pages you could not inspect as verification; label missing evidence and disagreements. Use the existing research tools rather than embedding download or request commands in the report workflow.

## Write the report

1. Lead with the answer or decision, then give scope and the evidence that supports it. Compare options only when the trade-offs matter. End with the smallest recommended next action, what would change the recommendation, and remaining unknowns.
2. Save Markdown to the requested local path. For a repository with no explicit destination, use `research/<topic-slug>.md` from its root unless it already has a research-report convention. Outside a project, use a session-local artifact unless a destination is specified. Do not silently overwrite an existing report: update it only when requested, otherwise choose an unused sibling name. A requested public documentation destination does not authorize publication.
3. Keep the report safe to share with its intended audience. Redact secrets and personal data; do not copy private traces, unusually large raw captures or internal identifiers into a shareable report. Do not edit the subject, change configuration, publish, or retain memory as a side effect.
4. Review the report for unsupported claims, actionable conclusions and accidental disclosure. Return the artifact path, the key conclusion and what remains unverified. If writing fails, report the actual failure rather than claiming the artifact exists.
