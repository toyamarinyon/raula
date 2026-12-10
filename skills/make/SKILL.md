---
name: make
description: Create or modify an artifact using the project's creative laws and theme when available. Use for new work, adding features, and revising the design, structure, or behavior of existing work.
disable-model-invocation: true
---

# Make

Identify what the artifact should help its audience see, decide, or do. Use the requested form and deliverable. For new work, choose a composition that fits the material. For a modification, inspect the existing artifact, identify the intended change, and preserve the content, behavior, and design decisions outside its scope.

## Project laws and theme

Resolve laws using the [shared law reference](../../laws/law-reference.md). Match each law's scope to the current task and the existing or planned implementation. Recheck scope if the implementation changes. Apply relevant laws to concrete decisions and transfer the mechanisms in their examples to the current material.

Resolve `.agents/raula/theme/` from the target project root. Use any theme files supplied for the task. On the first Make, copy `color.md` and `typography.md` from the [bundled theme directory](../../theme/) individually when their project counterparts are missing and the user has not supplied alternatives. Tell the user which theme presets you are adding. If the project location is read-only, use the bundled theme presets directly for missing files. Express the theme using the conventions of the chosen form.

Follow the relevant guidance below, then build or revise the artifact. Inspect the result as the audience will experience it. Check the brief, theme, and applicable laws against the actual result. For modifications, also check the existing behavior most affected by the change. If the intended effect is weak or a competing effect gets in the way, revise and check again. Return the artifact and briefly identify one consequential design decision.

## Guidance by form

- [Diagram](references/forms/diagram.md) for creating or revising a diagram, including architecture diagrams, workflows, and visual comparisons.
- [Image](references/forms/image.md) for turning a brief or discussion into an image, a set of static screen mockups, or a prompt for an image generator.
- [Web application](references/forms/web-application.md) for creating, prototyping, or modifying a Web application.
