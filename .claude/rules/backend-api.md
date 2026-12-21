---
paths:
  - "backend/**"
---
# Backend API

## REST conventions
- All routes start with /api/v1.
- Resource names are plural nouns: /watches, /orders.
- Success response shape: { "data": ... }
- Error response shape: { "error": { "code": "...", "message": "..." } }
- Status codes: 200 success, 201 created, 400 invalid input, 401 not logged in, 403 not allowed, 404 not found, 409 conflict, 500 server error.
- Every list endpoint is paginated, with a default and a maximum page size.
- Filtering, sorting and search happen on the server.

## DTOs (Data Transfer Objects)
- Never return a domain entity from a controller. Map it to a response DTO.
- Never pass the raw request body into a use case. Validate it, then map it to an input DTO.
- Request and response DTOs live in backend/src/interface/dto. Each request DTO has a validation schema.
- Use case input and output DTOs live in backend/src/application/dto.
- The domain layer has no DTOs.
- DTOs are plain data: no methods, no business logic.
- Naming: CreateWatchRequestDto, WatchListItemDto, WatchDetailDto, PlaceOrderInputDto, PlaceOrderOutputDto.
- Mapping happens in dedicated mapper functions, one file per entity: watch-mapper.ts.

## Return only what the screen needs
- A response DTO contains only the fields the frontend uses for that screen or action.
- List each field explicitly. Never spread a whole entity or database row into a response.
- Use separate DTOs for different views of the same entity, such as WatchListItemDto and WatchDetailDto.
- Before adding a field, name the screen that needs it. If none does, leave it out.
- When the frontend stops using a field, remove it.

## Error handling
- Throw typed errors: DomainError subclasses (for example OutOfStockError), ValidationError, NotFoundError, UnauthorizedError, InfrastructureError.
- Never throw plain Error or strings.
- One error middleware converts error types to HTTP responses. Controllers never build error responses themselves.
- Clients receive a stable error code and a safe message. Stack traces and internal details go only to the logs.
- No empty catch blocks. Catch an error only to handle it or to add context and rethrow.
- Unknown errors return 500 with a generic message and are logged with a request ID.
