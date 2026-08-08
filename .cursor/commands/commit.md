# Commit and push current branch

Stage all changes, commit with a clear message, and push the **current branch only**.

## Protected branches

**Do not commit or push to `main` or `develop` unless the user explicitly says `OVERRIDE`.**

If the current branch is `main` or `develop` and the user did not say `OVERRIDE`:
1. Stop immediately.
2. Tell the user which protected branch they are on.
3. Ask them to switch to a feature branch, or say `OVERRIDE` if they really want to push to that branch.

## Workflow

1. Run `git branch --show-current` to confirm the active branch.
2. If the branch is `main` or `develop`, apply the protected-branch rule above.
3. Run `git status` and `git diff` (staged and unstaged) to understand what changed.
4. Stage everything: `git add -A`
5. If there is nothing to commit after staging, say so and stop (do not push an empty commit).
6. Write a concise commit message (1–2 sentences) that explains **why** the change was made, not just what files changed.
7. Commit using a HEREDOC:

```bash
git commit -m "$(cat <<'EOF'
Your commit message here.

EOF
)"
```

8. Push the current branch and set upstream if needed:

```bash
git push -u origin HEAD
```

9. Report: branch name, commit message, and push result.

## Rules

- Never use `--no-verify`, `--force`, or `--force-with-lease` unless the user explicitly asks.
- Never push to `main` or `develop` without `OVERRIDE`.
- Never amend commits unless the user explicitly asks.
- Do not skip hooks.
