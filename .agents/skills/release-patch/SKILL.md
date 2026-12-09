---
name: release-patch
description: Bump the patch version of a repository, verify the release changes, commit, and push when authorized. Use for requests to ship current changes as a patch. Follow repository-specific release instructions when present.
---

# Release a Patch

Inspect the current branch, upstream, remote, staged and unstaged changes, release instructions, and recent release commits. Identify the authoritative version and any mirrors the repository keeps in sync. Treat unrelated changes or preexisting staged work as outside the release commit unless included by the user. Resolve version discrepancies or an ambiguous push target before publishing.

Increment the patch component, preserving major and minor. Update the version locations required by the repository. In Raula, update both `plugin.json` and `.claude-plugin/plugin.json`. Run applicable checks, including parsing edited manifests and checking the staged diff for whitespace errors. Stage only the release files and the changes the user intends to ship, then create a commit that names the version and the change.

Push to the authorized remote and branch. Create tags or hosted release objects only when the requested release or repository instructions call for them. If HTTPS authentication fails because a GitHub CLI credential helper points to a stale executable, locate the current `gh` and retry with command-scoped settings:

```sh
git -c credential.https://github.com.helper= \
  -c 'credential.https://github.com.helper=!gh auth git-credential' \
  push <remote> <branch>
```

If a retry is needed after the commit succeeds, push the existing commit. Preserve unrelated Git configuration and avoid force-pushing. Confirm the push result and branch status, then report the new version, commit, and destination. If publishing remains blocked, report the local commit and the concrete blocker.
