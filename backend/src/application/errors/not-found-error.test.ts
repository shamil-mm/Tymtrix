import { describe, expect, it } from "vitest";
import { NotFoundError } from "./not-found-error.js";

describe("NotFoundError", () => {
  it("keeps the message it was given", () => {
    const error = new NotFoundError("Watch not found.");

    expect(error.message).toBe("Watch not found.");
  });

  it("has the stable code NOT_FOUND", () => {
    const error = new NotFoundError("Watch not found.");

    expect(error.code).toBe("NOT_FOUND");
  });

  it("is named NotFoundError", () => {
    const error = new NotFoundError("Watch not found.");

    expect(error.name).toBe("NotFoundError");
  });
});
