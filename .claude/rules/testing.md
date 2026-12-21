# Testing

## What to test
- Every use case has unit tests covering the success path and each failure path.
- Every domain entity with rules has unit tests for those rules.
- Every API route has at least one integration test for success and one for invalid input.
- Bug fixes start with a failing test that reproduces the bug.

## How to test
- Unit tests use in-memory fakes that implement the port interfaces. No real database or network.
- Test names describe behaviour: "rejects an order when the watch is out of stock".
- Structure each test as arrange, act, assert.
- One behaviour per test. No logic (loops, conditions) inside tests.
- Test files sit next to the code they test: place-order.ts and place-order.test.ts.

## Rules
- Never delete, skip or weaken a test to make the suite pass. Fix the code or ask me.
- Never mark a task done with failing tests.
