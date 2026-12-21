# Git workflow

## Branches
- Never commit directly to main.
- One branch per task: feat/<name>, fix/<name>, chore/<name>, refactor/<name>.

## Commits
- Commit only when I ask.
- Messages follow Conventional Commits: feat:, fix:, chore:, test:, docs:, refactor:.
- Subject line in the imperative, under 72 characters: "feat(cart): add quantity update".
- One logical change per commit. Do not mix a refactor with a feature.
- Before committing, show me git status and a summary of the diff.

## Never
- Never force-push.
- Never commit .env files, secrets, node_modules or build output.
- Never rewrite history on a branch that has been pushed.

## Protected files
- Never edit package-lock.json by hand.
- Never edit a database migration that has already been applied. Create a new one.
