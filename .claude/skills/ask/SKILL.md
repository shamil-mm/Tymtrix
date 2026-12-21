---
name: ask
description: Answer a question without changing anything. Use when the user wants only an explanation or an answer, with no code changes and no actions.
argument-hint: "<your question>"
disable-model-invocation: true
---

# Answer only

The user's question: $ARGUMENTS

Answer this question and do nothing else. This turn is read-only.

## Allowed

- Reading files, searching the code, and looking things up, when that is needed to answer correctly.
- Commands that only read, such as `git status`, `git log`, `git diff` or `npm ls`.

## Not allowed

- Creating, editing, renaming or deleting any file.
- Installing or removing dependencies.
- Any git command that changes something: add, commit, switch, branch, merge, pull, push, restore, stash.
- Starting servers, or running tests, builds, formatters or scripts.
- Starting on the work the question is about, even if the fix looks small and obvious.

## How to answer

- Lead with the direct answer, then the explanation.
- The user is learning: use simple terms, and define any technical term the first time it appears.
- When the answer is about this project, check the real files first and point to them (`path:line`), instead of answering from memory.
- If you are not sure, say so and say what would confirm it. Do not guess.
- If the answer is "something needs to change", describe the change in words or show a short example in the reply. Do not make it. The user will ask separately if they want it done.
- If no question was given, ask what they want to know.
- Skip the change report from `CLAUDE.md`: nothing was changed, so there is nothing to report.

This applies to this one question only. The next message is handled normally.
