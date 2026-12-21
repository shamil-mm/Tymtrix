import { describe, expect, it } from "vitest";
import { UnauthorizedError } from "./unauthorized-error.js";

describe("UnauthorizedError", () => {
  it("keeps the message it was given", () => {
    const error = new UnauthorizedError("You must log in first.");

    expect(error.message).toBe("You must log in first.");
  });

  it("has the stable code UNAUTHORIZED", () => {
    const error = new UnauthorizedError("You must log in first.");

    expect(error.code).toBe("UNAUTHORIZED");
  });

  it("is named UnauthorizedError", () => {
    const error = new UnauthorizedError("You must log in first.");

    expect(error.name).toBe("UnauthorizedError");
  });
});
