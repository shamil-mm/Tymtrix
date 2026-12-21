import { describe, expect, it } from "vitest";
import { ValidationError } from "./validation-error.js";

describe("ValidationError", () => {
  it("keeps the message it was given", () => {
    const error = new ValidationError("Case size must be a positive number.");

    expect(error.message).toBe("Case size must be a positive number.");
  });

  it("has the stable code VALIDATION_ERROR", () => {
    const error = new ValidationError("Case size must be a positive number.");

    expect(error.code).toBe("VALIDATION_ERROR");
  });

  it("is named ValidationError", () => {
    const error = new ValidationError("Case size must be a positive number.");

    expect(error.name).toBe("ValidationError");
  });
});
