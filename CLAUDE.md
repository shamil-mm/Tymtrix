# Watch Store

An online store that sells watches. Customers browse and buy; admins manage the catalog and orders.

## Project layout
- backend/: REST API. Node.js, Express, TypeScript in strict mode. Runs on port 4000.
- frontend/: web app. Next.js with the App Router, TypeScript in strict mode. Runs on port 3000.
- The frontend talks to the backend only through its HTTP API. Neither app imports code from the other.
- Detailed rules live in .claude/rules/. Each rule exists in exactly one file.

## Domain terms
- Watch: a product. Has a brand, model, reference number, movement type (quartz, automatic, manual), case size in millimetres, strap material and water resistance.
- Variant: a purchasable version of a watch (for example a dial colour or strap option) with its own SKU, price and stock.
- Cart, Order, Customer, Admin: standard ecommerce meanings.
- Use these exact words in code, file names and API routes.

## Commands (run inside backend/ or frontend/)
- Install: npm install
- Dev: npm run dev
- Build: npm run build
- Test: npm test
- Lint: npm run lint
- Typecheck: npm run typecheck

## How to work with me
- I am learning. After each change, explain what you did and why in simple terms.
- Define any new technical term the first time you use it.
- Make one small change at a time and wait for me before starting the next.
- Ask before adding a new dependency.

## Definition of done
A task is finished only when all of these are true:
- Tests pass, and every new backend use case has unit tests.
- Lint and typecheck report no errors.
- No unrelated files were changed.
- You have given me the change report below.

## Change report
After every task, end your reply with:
1. Files changed: a table with columns File (full path), Status (created, modified, deleted, renamed), What changed, Why.
2. Details: for each modified file, the functions, classes, routes or fields added, changed or removed.
3. Verification: the exact commands you ran and their results.
4. Not done: anything skipped or unfinished and why, or "Nothing".
List every file you touched. Never write "various files" or "minor changes".
