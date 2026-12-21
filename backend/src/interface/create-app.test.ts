import request from "supertest";
import { describe, expect, it } from "vitest";
import { InMemoryLogger } from "../infrastructure/logging/in-memory-logger.js";
import { createApp } from "./create-app.js";

describe("GET /api/v1/health", () => {
  it("responds with 200 and the standard success shape", async () => {
    const app = createApp({ logger: new InMemoryLogger() });

    const response = await request(app).get("/api/v1/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ data: { status: "ok" } });
  });

  it("includes a request ID header", async () => {
    const app = createApp({ logger: new InMemoryLogger() });

    const response = await request(app).get("/api/v1/health");

    expect(response.headers["x-request-id"]).toEqual(expect.any(String));
  });
});

describe("an unknown route", () => {
  it("responds with 404 and the standard error shape", async () => {
    const app = createApp({ logger: new InMemoryLogger() });

    const response = await request(app).get("/api/v1/does-not-exist");

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      error: { code: "NOT_FOUND", message: "Route not found." },
    });
  });
});
