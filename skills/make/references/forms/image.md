# Create or Revise an Image

## Turn the discussion into a prompt

Identify what the viewer should understand from the image. Draw on decisions already made in the conversation, the user's references, and the intended use. Write a prompt that someone could use without access to the chat or repository. Describe the subject, composition, and focal point. Translate the applicable laws and theme into visible choices such as grouping, contrast, or type hierarchy. Include the intended aspect ratio and exact on-image wording when they matter.

For screen mockups, use the viewer's expectation, action, and resulting state to decide what each image shows. For example, if someone selects a process in an overview to understand its estimated savings, show that same process selected in the detail view with the estimate and its basis together. Across related images, keep shared names, figures, and visual conventions consistent. For an edit, identify the source image, what should change, and which details need to carry through.

## Deliver the image or prompt

When the user asks for an image, honor any requested tool or format. Otherwise, use the default for the current agent.

- In **Codex**, use the `$imagegen` skill and follow its instructions for generating or editing the image.
- In **Claude Code**, draw the image directly as a standalone SVG and deliver the `.svg` file. This works without an image generator.
- In **other coding agents**, use an available image generation or editing capability that supports the request and its references.

Inspect the resulting image at its intended size, checking the focal point, required wording and figures, and continuity across views. Correct material discrepancies where possible and return the image with any remaining discrepancy identified.

When the user asks for a prompt, or the required capability is unavailable or fails to produce an image, return the ready-to-copy prompt. If generation was requested, say briefly why the image is pending. For a set, make the prompt for each image usable on its own. Identify any reference images to attach and what each contributes. Keep tool-specific commands and parameters out of the handoff.
