---
name: propose-law
description: >
  Turn an improvement to Raula's bundled Laws of Making already discussed in
  the conversation into a GitHub issue when the user wants to propose it upstream.
---

# Propose a Law Change

## Issue schema

Use the proposal and evidence already discussed. Give the issue a title that names the proposed change or the gap it addresses. Structure the body with these three sections:

- **Context and outcome** — What the user was making or reviewing, what decision mattered, and what happened in the result.
- **Gap in the bundled laws** — Name the relevant law and explain where its guidance fell short. For a new law, describe the decision the existing laws did not cover.
- **Proposed change** — Describe what to add or revise, and what decision the change would help someone make in similar circumstances. Include proposed wording, examples, or before-and-after evidence when already available and suitable for public sharing. Preserve uncertainties from the conversation.

Use details suitable for a public issue. Generalize or omit private project details and ask only when essential information is missing or its public use needs confirmation.

## Create the issue

Treat a request to send the agreed proposal to Raula as authorization to create one issue in `toyamarinyon/raula`. If the user asks for a draft, return the draft.

Use an available GitHub issue-creation tool. With GitHub CLI, put the Markdown body in a temporary file and run `gh issue create --repo toyamarinyon/raula --title "$issue_title" --body-file "$issue_body_file"`. Return the issue URL. If creation fails, report the blocker and provide the prepared title and body. If the result is ambiguous, verify whether the issue exists before retrying.
