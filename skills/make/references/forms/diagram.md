# Create or Revise a Diagram

## Choose the question the diagram answers

Decide on one primary question the reader should be able to answer from the finished diagram. Apply [Express the Main Point Visually](../presets/laws/express-the-main-point-visually.md). Use the project's copy of that law when present and the bundled version when absent, including in projects with an existing law set.

Choose a composition based on what the reader needs to follow or compare.

| Reader's question | Composition |
| --- | --- |
| Which components are responsible for what, and how do they connect? | An architecture diagram with components inside their responsibility boundaries and labeled connections where the meaning is ambiguous. |
| In what order do participants exchange messages? | A sequence diagram with a lifeline for each participant and messages ordered over time. |
| Who acts, what passes between them, and where does responsibility change? | A workflow with labeled lanes when ownership matters. Place each step in its owner's lane and make the handoff visible. |
| What changed between two versions? | Aligned before-and-after views. Keep recurring elements in the same relative positions wherever possible. Move an element when its movement is part of the change. |

Use a representative request, file change, or interface state when it makes the answer concrete. If the reader needs a second question answered in detail, consider a separate figure. When adapting source material, identify reproduced figures, diagrams derived from the source, and illustrative details as applicable in the caption or accompanying text.

## Apply the project theme

Use the resolved `typography.md` and `color.md` from Make's theme setup for type roles and color tokens. If `.agents/raula/theme/diagram.md` exists, read it for diagram-specific guidance. It can map existing roles to diagram elements and specify spacing, grouping, line weight, connectors, and emphasis. When the file is absent, derive those choices from the shared theme and the diagram's purpose. An explicit visual direction or reference supplied for this diagram guides the relevant choices for this artifact.

For example, a project can add the following to `diagram.md` for technical articles.

> Use the Section heading and Label typography roles and keep their sizes close. Use Canvas for the background and Main text for labels. Group related elements through spacing and alignment. Use thin, readable outlines for responsibility boundaries or groups the reader should compare. Keep surfaces flat. Use Highlight where the reader should look first, such as a handoff or a changed component. Make that focal point identifiable through its label or placement as well.

## Check the finished diagram

Use available format-specific checks for label overflow, overlap, and content extending beyond the drawing area. View the exported or embedded diagram at its intended display size with its actual fonts and colors. Check that labels and essential lines are legible, that connections can be followed unambiguously, and that the figure and its caption answer the primary question. Revise the layout or simplify the figure when text or lines become hard to read at that size.

The composition, theme, and verification guidance draws on [Diagram Design](https://github.com/cathrynlavery/diagram-design).
