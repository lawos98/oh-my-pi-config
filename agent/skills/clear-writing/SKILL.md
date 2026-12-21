---
name: clear-writing
description: Write or revise reader-facing prose in clear, engaging English. Use for explanations, replies, documentation, and requests for simple, readable, attention-friendly writing. Preserve technical meaning and adapt to the reader; do not change code or structured content as a side effect.
---

# Clear writing

Help the reader understand the point without fighting the text. Write for a capable developer who prefers simple English, unless the request or audience calls for something else. Simple does not mean childish, incomplete, or free of technical terms.

## Start with the reader

1. Identify the reader's question, the purpose of the text, and the requested depth. For an existing document, read the selected text and enough context to preserve its voice, terminology, and format.
2. Lead with the answer, result, decision, or important condition. For a procedure, make the starting point and desired result clear. Put a warning before the action it affects.
3. Use familiar words and direct verbs. Keep necessary technical terms; briefly explain a term or acronym when this audience is unlikely to know it. Use one term consistently for one concept.
4. Give each paragraph a clear point. Split dense material into meaningful sections; use descriptive headings and lists when they help the reader find or understand something. Number steps when order matters. Do not turn every sentence into a bullet.
5. Make the writing engaging through a useful outcome, concrete detail, or a small relevant example. Use warmth or light humor only when appropriate to the material and the reader. Avoid forced jokes, slang, hype, clickbait, and talking down to the reader.
6. For a complex topic, give a short orientation first, then the detail needed for the requested task. Keep conditions, exceptions, and safety information near the claims or steps they affect. A short answer is not a complete answer if it leaves out requested work.

If a complete answer or idea fits in one short, clear sentence, write one sentence. Do not add a second sentence that merely repeats it. Use more sentences or a list when that makes the meaning easier to follow. Keep necessary conditions and relationships clear; do not squeeze them into an overloaded sentence or split them into disconnected fragments.

Choose sentence length, punctuation, and voice for clarity, not a fixed score or word count. Prefer active voice when the actor is known and it helps; do not invent an actor. Match the project's language and the user's requested style, audience, and format.

## Choose the clearest form

Before explaining a complicated idea in several paragraphs, consider whether a visual or a small worked example would make it easier to grasp. Use the simplest suitable form, not a decorative extra:

- **A sentence** for a complete, simple point; a short list for distinct items or ordered actions.
- **A table** for comparing numbers or options; a worked calculation when the method matters. Show relevant units, inputs, assumptions, and uncertainty. Do not chart the same data again in a chat reply.
- **A diagram** for a flow, sequence, state, dependency, or structure that is hard to follow in prose. In chat, use Mermaid for structure and SVG for a layout or geometry Mermaid cannot express. Keep labels and arrow meanings clear.
- **A real image or screenshot** when appearance or location is the point. Use an existing or authorized capture, focus on the relevant area, and protect private data. Keep code, commands, and other copyable text as text.
- **Video or animation** only when motion or a demonstration materially helps and the task authorizes it. A handbook needs an explicit video or animation request. Use a still diagram or short sequence when that is enough; never autoplay.

Keep media accurate, readable, and close to the point it explains. Distinguish source-backed behavior from an illustration; do not invent data, relationships, or measurements. Avoid repeating the same information in visible forms just for decoration. Provide accessible alternatives appropriate to the medium: text alternatives for images and complex diagrams, and captions for meaningful audio plus a descriptive transcript for video. Follow the target format and existing documentation media rules; do not expand the requested edit scope or install tools merely to add media.

## Protect meaning

- When revising, preserve facts, dates, numbers, units, names, attribution, citations, uncertainty, conditions, warnings, and the strength of requirements. Do not add claims, causes, examples, or guarantees to make the prose more vivid.
- Leave code, commands, identifiers, configuration, quoted text and errors, frontmatter, links, anchors, tables, and structured data unchanged unless the user asks to change them. Do not silently change the selected scope.
- When drafting, ground technical claims in the available evidence. If a useful example is hypothetical, label it as an illustration; do not present it as observed behavior. Say when an answer-changing fact is unknown.
- Respect the reader's expertise. Do not imitate a child's voice or assume an age, diagnosis, reading ability, or attention span. Short words are a preference, not a guarantee that any particular reader will understand.

## Work with other skills

This skill sets the default writing style; it does not add a separate rewrite pass or replace the task's specialist workflow.

- `i-have-adhd` owns attention-friendly reply structure and completion of the user's full request.
- `simple-english` adds technical-prose and runbook guidance within its scope; use strict ASD-STE100 only on explicit request.
- `stop-slop` handles ordinary anti-slop and prose cleanup. `humanizer` handles explicitly requested humanizing or naturalizing of existing documentation, with its preservation rules. Do not stack full rewrite passes.
- When available, `documentation-and-adrs`, `service-documentation`, and `tutorial-authoring` own their respective document workflows. Keep requirements and contracts exact. For handbook diagrams and authorized video, follow `service-documentation`, `archify`, and `hyperframes` as applicable.
- For agent-facing instructions, use `writing-for-agents` and, for skills, `skill-creator` when available; clarity must not remove operational constraints.

## Finish

Check that the reader can find the answer, follow any steps, and understand necessary terms. Compare revisions with their source for meaning and protected content. Do not claim a reading level, accessibility conformance, or reader comprehension was verified without an actual check.

## References

- [Google: Short sentences](https://developers.google.com/tech-writing/one/short-sentences) and [Illustrating](https://developers.google.com/tech-writing/two/illustrations) cover technical prose and purposeful visuals.
- [W3C: Keep text succinct](https://www.w3.org/WAI/WCAG2/supplemental/patterns/o3p05-succinct-text/) and [Use clear words](https://www.w3.org/WAI/WCAG2/supplemental/patterns/o3p01-clear-words/) are supplemental cognitive accessibility guidance.
- [W3C: Complex images](https://www.w3.org/WAI/tutorials/images/complex/) and [audio and video planning](https://www.w3.org/WAI/media/av/planning/) cover accessible alternatives.
- [Digital.gov: Test for understanding](https://digital.gov/guides/plain-language/test) describes reader-based comprehension checks.
