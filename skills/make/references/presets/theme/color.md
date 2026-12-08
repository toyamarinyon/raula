# Color

Use this cool neutral light palette as the default. Keep chroma at 0.010 and hue at 245 across the scale. Build hierarchy with lightness, spacing, and type. Define any project-specific accent colors in the project's color theme.

```css
:root {
  --gray-1: oklch(0.99 0.010 245);
  --gray-2: oklch(0.96 0.010 245);
  --gray-3: oklch(0.92 0.010 245);
  --gray-4: oklch(0.86 0.010 245);
  --gray-5: oklch(0.76 0.010 245);
  --gray-6: oklch(0.65 0.010 245);
  --gray-7: oklch(0.54 0.010 245);
  --gray-8: oklch(0.43 0.010 245);
  --gray-9: oklch(0.32 0.010 245);
  --gray-10: oklch(0.23 0.010 245);
  --gray-11: oklch(0.16 0.010 245);
  --gray-12: oklch(0.1 0.010 245);
}
```

| Theme role | Token | Use |
| --- | --- | --- |
| Canvas | `--gray-2` | Main background |
| Surface | `--gray-1` | Secondary surface and text on primary actions |
| Selection | `--gray-3` | Selected background, paired with a visible mark or label |
| Main text | `--gray-11` | Headings, body, labels, and status text |
| Primary action | `--gray-9` | Primary action fill with Surface text, or a visible selection mark |
| Approved | `--gray-7` | Checkmark alongside the status label |
| In review | `--gray-7` | Half-filled circle alongside the status label |
| Draft | `--gray-7` | Outline circle alongside the status label |
| Highlight | `--gray-4` | Occasional emphasis, with Main text when used as a background |

Keep labels readable with Main text. Distinguish statuses by their labels and, when markers are useful, by marker shape.
