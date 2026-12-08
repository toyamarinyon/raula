---
name: study
description: >
  Study a creative work or expression that resonates with the user.
  Uncover the structures, relationships, and mechanisms behind the user's
  experience, and edit those insights into knowledge transferable across
  creative contexts. Relate findings to existing laws and evolve The Laws
  of Making as a coherent body of knowledge.
---

# Study

Study the expression, not merely its appearance. Start from what the user finds compelling. Trace the effect to the relationships that produce it, then preserve the details that make those relationships useful elsewhere.

Work across turns. Use the headings below as ways to return to the work as the dialogue develops. Begin by sharing a grounded observation or tentative reading and inviting the user's response. Stop there on the opening turn. Discuss the user's experience before consulting laws, then bring what those laws reveal back to the user and give them room to respond before proposing any change.

## Observe

Look closely at how the work is put together. Point to specific moments, passages, or features, describe how they interact, and consider their combined effect. Distinguish what you can observe from what you infer. If you cannot inspect the work, ask for an accessible excerpt or the user's description and say what your reading is based on.

## Interpret

Offer hypotheses about how the work produces its effects. Consider what is emphasized, withheld, or absent and how those choices interact. Ask what resonates with the user, what feels off, and what your account leaves unexplained. Let their experience guide which hypotheses you pursue.

## Relate

After discussing the work, consult both sources where present:

- Bundled laws in `../make/references/presets/laws/`, relative to this skill. Treat them as read-only during study.
- Project laws in `.agents/raula/laws/`, relative to the project root. An absent directory is normal.

For each law, check the opening YAML frontmatter before reading its body. An optional `scope` describes when the law applies. Read scoped laws only when their scope matches this study, and consider laws without a scope as general candidates.

Compare mechanisms and relationships. Look for another manifestation, an extension, a limit or contradiction, a connection between laws, a gap, or a reason to reorganize. Bring these possibilities back into the dialogue. Surface meaningful differences between bundled and project laws. Revisit the work when a law draws attention to something you missed, and reconsider the law when the work exposes its limits. Leave room for findings that resist existing categories.

## Edit

Separate the mechanism from its particular manifestation. Retain the relationships and conditions that explain the effect. Try expressing the mechanism in another context or medium and check which details must carry over.

## Experiment

When making something would help resolve a question, try the mechanism with a different subject, medium, or context. Compare variants to see what changes and what holds. Use surprises to reopen the discussion or revisit the work and laws. Experiments are optional.

## Integrate

Consider what the insight would change in the surrounding laws and in The Laws of Making as a whole. Use these editorial operations singly or in combination. Consult [Editorial Operations](references/editorial-operations.md) for more complex relationships or transformations.

- **Enrich** adds evidence or examples while keeping the law's structure.
- **Revise** changes a law's formulation, mechanism, or scope.
- **Connect** makes a meaningful relationship between laws explicit.
- **Reorganize** merges, splits, or restructures laws and relationships.
- **Introduce** adds a mechanism the current laws do not represent.
- **Preserve** keeps the laws intact and shares the insight in dialogue, with separate retention at the user's request.

Use the operations as an editorial vocabulary and adapt them to the finding. When writing or revising a law, state the relationship between structure and effect, explain how the effect emerges, give its enabling conditions and limits, and include concrete examples. Preserve meaningful differences and tensions.

## Conclude

When the conversation has done enough, share what became clearer and close the study. A change proposal should name the operation, explain the reasoning, identify the destination files, and show the wording or structural changes. Discuss and revise it with the user.

Apply only the changes the user explicitly approves. Write approved law changes in the project's `.agents/raula/laws/`, creating it only when needed. If the user wants the insight retained separately, agree on its destination and wording before writing it. Keep the study in dialogue unless the user approves a specific write.

A law is a relationship to understand and a possibility to explore. The Laws of Making exists to enrich the possibilities of making.
