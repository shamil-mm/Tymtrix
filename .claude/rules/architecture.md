# Architecture

## Backend layers (Clean Architecture)
- backend/src/domain: entities, value objects, domain errors. Imports nothing from Express, the database, or other layers.
- backend/src/application: use cases, ports (interfaces), input and output DTOs. Imports only from domain.
- backend/src/infrastructure: implementations of ports, such as repositories and the payment gateway.
- backend/src/interface: Express routes, controllers, request and response DTOs, validation, error middleware.
- backend/src/main.ts: the composition root. The only place that creates concrete classes and wires them together.

## Dependency rule
- Dependencies point inward only: interface -> application -> domain. Infrastructure depends on application and domain.
- A use case receives its dependencies through its constructor as interfaces.
- If an inner layer needs something from an outer layer, define an interface in the inner layer and implement it outside.

## SOLID
- Single responsibility: one class, function or component does one job and has one reason to change.
- Open/closed: add behaviour with a new class that implements an existing interface, not by editing working code.
- Liskov substitution: every implementation of an interface works wherever that interface is used.
- Interface segregation: small, focused interfaces. No interface forces a class to implement methods it does not need.
- Dependency inversion: use cases depend on interfaces, never on concrete classes.

## Feature shape
- One use case per file, named as an action: place-order.ts, add-watch-to-cart.ts.
- Controllers stay thin: validate, call one use case, map the result to a response.
- Business rules live in domain or application, never in controllers, repositories or the frontend.

## Decisions
- Do not introduce a new pattern, layer or library without asking first.
- Prefer the simplest design that satisfies these rules. No speculative abstractions.
