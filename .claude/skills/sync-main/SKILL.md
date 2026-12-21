---
name: sync-main
description: After a pull request has been merged on GitHub, switch to main, pull the latest code and tidy up the merged branch. Use when the user says they merged a PR, or asks to get back onto main with the latest code.
disable-model-invocation: true
---

# Sync main after a merge

The user has merged a pull request on GitHub and wants their local copy to match.

## 1. Check it is safe to switch

Run `git status --short --branch` and note the current branch name.

If there are uncommitted changes, stop. Show them and ask the user what to do. Do not stash, discard or commit them without being asked.

## 2. Update main

1. `git fetch --prune origin` (downloads the latest state and forgets branches deleted on GitHub).
2. `git switch main`.
3. `git pull --ff-only`.

`--ff-only` means "only move main forward". If it fails, local `main` has commits that GitHub does not. Stop and explain; never reset, rebase or force anything to make it pass.

## 3. Tidy the branch that was merged

If the user was on a task branch in step 1, check that its work reached `main` before deleting anything:

1. Run `git merge-base --is-ancestor <branch> main`. Exit code 0 means every commit on the branch is contained in `main`.
2. Exit code 0: delete the branch with `git branch -d <branch>`. Never use `-D`.
3. Any other exit code: do not run `git branch -d` at all. Keep the branch and tell the user. Common reasons: the PR is not merged yet (or not even created), or it was merged with "Squash and merge", which git cannot recognise as merged. Let the user decide whether to delete it.

Do not rely on `git branch -d` alone as the safety check. It also deletes a branch that is merely pushed to its own copy on GitHub, even when that branch has not been merged into `main`.

If the pull in step 2 said "Already up to date" and the branch is not contained in `main`, say plainly that the PR does not appear to be merged yet.

Never delete a branch on GitHub from this skill.

## 4. Install if dependencies changed

If the pull changed `backend/package-lock.json` or `frontend/package-lock.json`, tell the user to run `npm install` in that folder (or offer to run it). Do not run it unasked.

## 5. Report

Show:
- the output of the pull (which commits and files arrived, or "Already up to date");
- `git log --oneline -5`;
- which local branch was deleted, or why it was kept;
- the final `git status --short --branch`, which should read `## main...origin/main` with nothing below it.
