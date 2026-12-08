---
name: make
description: Create or modify an artifact using the project's creative laws and theme when available. Use for new work, adding features, and revising the design, structure, or behavior of existing work.
disable-model-invocation: true
---

# Make

Identify what the artifact should help its audience see, decide, or do. Use the requested form and deliverable. For new work, choose a composition that fits the material. For a modification, inspect the existing artifact, identify the intended change, and preserve the content, behavior, and design decisions outside its scope.

## Project laws and theme

Resolve `.agents/raula/laws/` and `.agents/raula/theme/` from the target project root. Use additional laws or theme files supplied for the task as well.

For the first Make in a project, use the bundled defaults for any missing knowledge. If the project has no Law Markdown files, copy the starter set from `references/presets/laws/` relative to this skill. Copy `color.md` and `typography.md` from `references/presets/theme/` individually when their project counterparts are missing. Treat explicitly supplied laws or theme files as project choices for the corresponding defaults. Tell the user which presets you are adding and use the project copies for the work. Preserve any existing files. If the project location is read-only, use the bundled presets directly for missing knowledge.

Check each law’s opening YAML frontmatter before reading its body. An optional `scope` describes when the law applies. Match it against the current task and the existing or planned implementation. Read only matching scoped laws. Consider laws without a scope as general candidates. Recheck scope if the implementation changes. Apply relevant laws to concrete decisions in the work. Transfer the mechanism of a law's example to the current material. Express the same theme using the conventions of the chosen form.

Follow the relevant guidance below, then build or revise the artifact. Inspect the result as the audience will experience it. Check the brief, theme, and applicable laws against the actual result. For modifications, also check the existing behavior most affected by the change. If the intended effect is weak or a competing effect gets in the way, revise and check again. Return the artifact and briefly identify one consequential design decision.

## Guidance by form

- [Diagram](references/forms/diagram.md) for creating or revising a diagram, including architecture diagrams, workflows, and visual comparisons.
- [Web application](references/forms/web-application.md) for creating, prototyping, or modifying a Web application.
