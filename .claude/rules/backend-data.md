---
paths:
  - "backend/**"
---
# Backend data and performance

## Money
- Store and calculate all prices as integers in the smallest currency unit (paise).
- Never use floating point numbers for money.
- Keep the currency code next to every amount.
- An order stores the price paid at the time of purchase. It never reads the current catalog price.

## Database
- All schema changes go through migrations.
- Queries select only the columns the DTO needs.
- Avoid N+1 queries: load related data in one query or one batch, never inside a loop.
- Add an index for every column used in a filter, sort or join.
- Operations that must succeed or fail together run in one transaction, such as creating an order and reducing stock.
- Stock can never go below zero. Enforce this in the domain and with a database constraint.

## Performance
- Run independent async operations in parallel with Promise.all.
- Compress responses.
- Set Cache-Control headers on data that rarely changes, such as brands and categories.
- Measure before optimising. Do not add caching or complexity without evidence of a slow path.
