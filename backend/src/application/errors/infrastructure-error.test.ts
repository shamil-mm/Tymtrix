import { describe, expect, it } from "vitest";
import { InfrastructureError } from "./infrastructure-error.js";

describe("InfrastructureError", () => {
  it("keeps the message it was given", () => {
    const error = new InfrastructureError("The database is unreachable.");

    expect(error.message).toBe("The database is unreachable.");
  });

  it("has the stable code INFRASTRUCTURE_ERROR", () => {
    const error = new InfrastructureError("The database is unreachable.");

    expect(error.code).toBe("INFRASTRUCTURE_ERROR");
  });

  it("is named InfrastructureError", () => {
    const error = new InfrastructureError("The database is unreachable.");

    expect(error.name).toBe("InfrastructureError");
  });

  it("keeps the original failure as its cause", () => {
    const originalFailure = new Error("connection refused");

    const error = new InfrastructureError(
      "The database is unreachable.",
      originalFailure,
    );

    expect(error.cause).toBe(originalFailure);
  });
});
