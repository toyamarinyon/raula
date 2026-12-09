# Resolve the Laws of Making

Read Law Markdown files from [the bundled directory](laws/) beside this guide and from `.agents/raula/laws/` in the target project root. If the project root is unknown or has no law directory, use the bundled directory.

Resolve laws by filename before checking applicability. For each filename, use the project file when present and the bundled file otherwise. Include any additional laws the user supplies for the task.

Read the opening YAML frontmatter of each resolved law before reading its body. Read a scoped law only when its `scope` applies to the task. Consider laws without a scope as general candidates. A project file takes precedence even when its scope does not apply.

Read both sources in place. Only Study writes laws, when applying an approved change to the project's law directory. Keep the bundled files read-only.
