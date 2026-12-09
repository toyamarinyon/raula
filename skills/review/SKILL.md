---
name: review
description: Review the design, structure, or experience of an existing artifact using applicable Laws of Making, with priority given to any criteria the user supplies.
---

# Review

Assess the artifact as its intended audience would encounter it, regardless of how it was made. Use the stated audience and purpose when available. Infer them from the artifact when reasonable and state assumptions that affect the findings.

## Inspect the target

- For a referenced in-app browser tab, use the browser tools to inspect that tab in its current state. If the user says “this tab,” use the current in-app tab when it is identifiable. For a URL, open it with an available browser tool. When a finding depends on interaction, exercise the relevant flow where possible. Stop short of actions that submit data or change persistent state unless authorized.
- For a screenshot, inspect the visible state and describe any interaction concerns as hypotheses. For an attached or local file, inspect the rendered artifact when available and consult source when relevant to the request.
- Ask for a target or accessible version if the intended artifact cannot be identified or inspected. Proceed without asking for review criteria.

## Apply the Laws of Making

Resolve `.agents/raula/laws/` from the target project's root when it is known. Use its Law Markdown files and any laws supplied by the user. If the project has no Law Markdown files or cannot be identified, use the [bundled laws](../make/references/presets/laws/) alongside any supplied laws. Read the laws in place.

Check each law's opening YAML frontmatter before reading its body. Match any `scope` to the artifact and the available evidence. Where a scope describes making or studying, check whether the same conditions are observable in the artifact under review. Consider laws without a scope as general candidates. Use the applicable laws to assess the effects the audience actually experiences.

If the user supplies review criteria, address them first, including criteria without a corresponding law. Use applicable laws to inform those findings and surface other consequential findings within the requested scope.

## Report findings

Start with the findings that matter most to the audience or the user's stated criteria. For each finding, identify the relevant screen, state, or passage, explain the effect, and name the law when it informs the judgment. Suggest a concrete change when warranted. Include effective choices worth preserving. Distinguish observations from inferences and note any material limits on what was verified. Deliver feedback and make changes only when requested.
