import express, { type Express } from "express";
import request from "supertest";
import { describe, expect, it } from "vitest";
import { InfrastructureError } from "../../application/errors/infrastructure-error.js";
import { NotFoundError } from "../../application/errors/not-found-error.js";
import { UnauthorizedError } from "../../application/errors/unauthorized-error.js";
import { ValidationError } from "../../application/errors/validation-error.js";
import type { Logger } from "../../application/ports/logger.js";
import { DomainError } from "../../domain/errors/domain-error.js";
import { InMemoryLogger } from "../../infrastructure/logging/in-memory-logger.js";
import { createErrorMiddleware } from "./error-middleware.js";
import { requestIdMiddleware } from "./request-id-middleware.js";

class OutOfStockError extends DomainError {
  public readonly code = "OUT_OF_STOCK";

  public constructor() {
    super("This watch is out of stock.");
  }
}

function createAppThatThrows(error: unknown, logger: Logger): Express {
  const app = express();
  app.use(requestIdMiddleware);
  app.get("/", () => {
    throw error;
  });
  app.use(createErrorMiddleware(logger));
  return app;
}

const GENERIC_ERROR_BODY = {
  error: {
    code: "INTERNAL_SERVER_ERROR",
    message: "Something went wrong. Please try again later.",
  },
};

describe("error middleware", () => {
  it("answers a ValidationError with 400 and its code and message", async () => {
    const error = new ValidationError("Case size must be positive.");
    const app = createAppThatThrows(error, new InMemoryLogger());

    const response = await request(app).get("/");

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      error: {
        code: "VALIDATION_ERROR",
        message: "Case size must be positive.",
      },
    });
  });

  it("answers an UnauthorizedError with 401", async () => {
    const error = new UnauthorizedError("You must log in first.");
    const app = createAppThatThrows(error, new InMemoryLogger());

    const response = await request(app).get("/");

    expect(response.status).toBe(401);
    expect(response.body).toEqual({
      error: { code: "UNAUTHORIZED", message: "You must log in first." },
    });
  });

  it("answers a NotFoundError with 404", async () => {
    const error = new NotFoundError("Watch not found.");
    const app = createAppThatThrows(error, new InMemoryLogger());

    const response = await request(app).get("/");

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      error: { code: "NOT_FOUND", message: "Watch not found." },
    });
  });

  it("answers a DomainError with 409 and the code of the subclass", async () => {
    const app = createAppThatThrows(
      new OutOfStockError(),
      new InMemoryLogger(),
    );

    const response = await request(app).get("/");

    expect(response.status).toBe(409);
    expect(response.body).toEqual({
      error: { code: "OUT_OF_STOCK", message: "This watch is out of stock." },
    });
  });

  it("hides the details of an InfrastructureError behind a generic 500", async () => {
    const error = new InfrastructureError("Database password rejected.");
    const app = createAppThatThrows(error, new InMemoryLogger());

    const response = await request(app).get("/");

    expect(response.status).toBe(500);
    expect(response.body).toEqual(GENERIC_ERROR_BODY);
  });

  it("hides the details of an unknown error behind a generic 500", async () => {
    const error = new TypeError("cannot read properties of undefined");
    const app = createAppThatThrows(error, new InMemoryLogger());

    const response = await request(app).get("/");

    expect(response.status).toBe(500);
    expect(response.body).toEqual(GENERIC_ERROR_BODY);
  });

  it("logs an unknown error together with the request ID", async () => {
    const error = new TypeError("cannot read properties of undefined");
    const logger = new InMemoryLogger();
    const app = createAppThatThrows(error, logger);

    const response = await request(app).get("/");

    expect(logger.entries).toEqual([
      {
        level: "error",
        message: "Unhandled error",
        context: { requestId: response.headers["x-request-id"], err: error },
      },
    ]);
  });

  it("does not log errors caused by the caller", async () => {
    const logger = new InMemoryLogger();
    const app = createAppThatThrows(new NotFoundError("Not found."), logger);

    await request(app).get("/");

    expect(logger.entries).toHaveLength(0);
  });
});
