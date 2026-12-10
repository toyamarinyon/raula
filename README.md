# Raula

Raula helps you study what makes a creative work compelling and use what you learn in your own work. Its Laws of Making describe how choices such as spacing and emphasis affect what people notice and understand.

- **Study** a work you admire and turn what you learn into a principle you can reuse.
- **Make** or revise an artifact using your project's laws and theme. The first Make can seed a project with a cool neutral color palette and typography.
- **Review** an existing artifact using the applicable laws and any criteria you specify.

> `$make` Build a household budget app that shows income, spending, and the balance for each month.

Two separate chats received the same brief. One also used Make, Raula’s laws, and its theme.

| With Raula | Without Raula |
| --- | --- |
| [![Household Budget with cool gray surfaces and a dark balance card](docs/images/household-with-raula.png)](docs/images/household-with-raula.png) | [![Daybook with a blue palette and a large serif title](docs/images/household-without-raula.png)](docs/images/household-without-raula.png) |

Household Budget uses Raula’s typography preset and its 12-step OKLCH palette of subtly blue grays. The dark balance card stands out against the lighter income and spending cards.

## Getting started

- **Claude Code:** Run `/plugin marketplace add toyamarinyon/raula`, then `/plugin install raula@raula`. Invoke `/raula:make`.
- **Codex:** Run `codex plugin marketplace add toyamarinyon/raula` and `codex plugin add raula@raula-plugins`. Select the Raula Make, Study, or Review skill in your project.

## Skills

Study, Make, and Review read project laws from `.agents/raula/laws/` and bundled laws from the plugin’s [`laws/`](laws/) directory. When a filename exists in both places, the project law takes precedence. Study saves approved new laws and revisions in the project.

- **Study** — Explore how a work achieves its effect and turn what you learn into a reusable law. In Claude Code, invoke `/raula:study`.
- **Make** — Create or revise an artifact using your project's laws and theme. Invoke it explicitly with `$make` in Codex or `/raula:make` in Claude Code. For [images and static screen mockups](skills/make/references/forms/image.md), Codex uses `$imagegen` and Claude Code draws an SVG. If the agent cannot produce the requested image, Make returns a prompt you can paste into another generator.
- **Review** — Assess an artifact using the applicable laws. Invoke `$review` in Codex or `/raula:review` in Claude Code. Reference an in-app browser tab, share a URL, attach a screenshot, or point to a local file. Any review criteria you specify take priority.

> `$review` Review this tab. In particular, can a first-time user find how to change the month?

- **Propose Law** — Turn an improvement to the bundled laws you've discussed into an upstream GitHub issue. Invoke `$propose-law` in Codex or `/raula:propose-law` in Claude Code when you're ready to submit the proposal.

[MIT License](LICENSE)
