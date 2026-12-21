# Code style

## Naming
- File names in kebab-case: place-order.ts.
- Classes, types, interfaces and React components in PascalCase.
- Functions and variables in camelCase. Constants in UPPER_SNAKE_CASE.
- Clear, full names. No abbreviations. Booleans start with is, has or can.
- One class or component per file.

## TypeScript
- Strict mode is always on.
- No `any`. Use `unknown` and narrow it when the type is not known.
- No non-null assertions (!) and no type casts to silence errors.
- Exported functions declare their return type.

## Readability
- Small functions that do one thing.
- Return early instead of nesting. Aim for one level of nesting.
- No magic numbers or strings. Give them a named constant.
- No commented-out code and no dead code.
- Comments explain why, not what.

## Formatting
- Prettier and ESLint decide formatting. Do not argue with them or disable rules inline without a comment explaining why.
