---
name: verify-in-new-chat
description: Smoke-test a local skill, workflow, or feature in a fresh Codex chat using a representative task. Use when the user wants a separate chat to try the current working files and report what happened.
---

# Verify in a New Chat

Choose one realistic task that exercises the changed behavior. Use the user's scenario when supplied. State what observable outcome would count as success and choose the smallest set of files needed to run and verify the task. Inspect the working tree so local and untracked changes under test are included.

When the user has requested a new chat, discover the Codex desktop tools. Call `list_projects` before `create_thread`. Use a local projectless chat when testing copies in isolation. Use the user's selected project when they specify one.

Give the new chat a self-contained prompt with the task, absolute source paths, the relative paths to preserve when copying, the intended deliverable, and the checks to run. Copy supporting references and relevant project configuration along with the entrypoint. Ask the new chat to work on the copies and return absolute links to the results and the verification outcome. Describe what the result should achieve and give it room to make ordinary implementation choices.

Use `wait_threads` with the returned chat and host IDs. Carry the latest cursor forward and follow through to completion. Check that the requested deliverables exist and that the evidence addresses the behavior under test. Report the result, any unverified checks, and links to the artifacts. Include the chat directive required by `create_thread`.
