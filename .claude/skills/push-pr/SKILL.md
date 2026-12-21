---
name: push-pr
description: Put the current uncommitted work on a task branch, commit it, push it to GitHub and open a pull request with a title and description. Use when the user asks to push their changes, ship their work, or open a PR.
argument-hint: "[optional note about what the change is]"
disable-model-invocation: true
---

# Push work and open a pull request

Running this skill is the user asking for a commit, a push and a pull request (PR). Follow `.claude/rules/git-workflow.md` throughout. Extra context from the user, if any: $ARGUMENTS

## 1. Look before touching anything

Run `git status --short --branch` and `git diff --stat` (plus `git diff --cached --stat` if anything is staged), and read enough of the diff to describe it accurately.

Stop and tell the user, without committing, if:
- there is nothing to commit and nothing unpushed;
- a file looks like a secret or should be ignored (`.env`, keys, tokens, `node_modules`, build output);
- there is no `origin` remote.

## 2. Run the checks

For each of `backend/` and `frontend/` that has changed files and a `package.json`, run `npm test`, `npm run lint` and `npm run typecheck` inside it. If any fail, stop and show the output. Never commit failing work and never weaken a test to get past this step.

## 3. Get onto a task branch

- On `main`: create and switch to a new branch. Never commit to `main`.
- Already on a task branch: stay on it.

Branch names are `feat/<name>`, `fix/<name>`, `chore/<name>` or `refactor/<name>`, with a short kebab-case name that describes the change, for example `feat/list-watches`.

## 4. Commit

- Stage files by name. Do not use `git add -A` or `git add .`.
- One logical change per commit. If the work contains unrelated changes (a refactor and a feature, say), make separate commits.
- Messages follow Conventional Commits, imperative, subject under 72 characters, for example `feat(cart): add quantity update`. Add a short body when the reason for the change is not obvious from the subject.
- Before committing, show the user the list of files going into each commit and its message. Then commit without waiting, unless something in step 1 looked wrong.

## 5. Push

`git push -u origin <branch>`. Never force-push. If the push is rejected, stop and explain why.

## 6. Open the pull request

Write the PR text from the full diff against `main` (`git diff main...HEAD`), not only the last commit.

- Title: the same style as a commit subject.
- Description, in this shape:

  ```
  ## What changed
  - Two to five bullets in plain language.

  ## Why
  One or two sentences.

  ## How to check
  - The commands that were run and their results.
  - Anything the reviewer should try by hand.

  ## Not included
  Anything deliberately left out, or "Nothing".
  ```

Then create it:
- If `gh` is installed and logged in (`gh auth status`): `gh pr create --base main --title ... --body ...`.
- Otherwise, build a link the user can click, with the title and description URL-encoded:
  `https://github.com/<owner>/<repo>/compare/main...<branch>?expand=1&title=<title>&body=<body>`
  Take `<owner>/<repo>` from `git remote get-url origin`. Say clearly that the PR is not created until they click "Create pull request".

## 7. Report

End with the branch name, each commit (short hash and subject), the PR link, and the change report that `CLAUDE.md` asks for. Do not merge the PR; the user reviews and merges it on GitHub.
