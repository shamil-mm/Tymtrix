# Security

## Secrets and environment
- Secrets live in .env files, which are never committed.
- Every environment variable is also listed in .env.example with a fake value.
- Read environment variables in one config module that validates them at startup.
- Never expose secrets to the browser through NEXT_PUBLIC_ variables.

## Input and output
- Validate every request body, query string and route parameter on the backend.
- Never trust data from the frontend, including prices and totals. Recalculate them on the server.
- Use parameterised queries only. Never build SQL from strings.
- Response DTOs never include password hashes, tokens or internal fields.

## Authentication and access
- Hash passwords with a slow, salted algorithm such as argon2 or bcrypt. Never store or log plain passwords.
- Check on the server that the logged-in user is allowed to perform each action. Admin routes verify the admin role.
- Rate-limit login, registration and checkout endpoints.

## Payments
- Never store card numbers or CVV codes. Use the payment provider's hosted checkout.

## Logging
- No console.log in committed code. Use the project logger.
- Never log passwords, tokens, card details or full request bodies.
