import { describe, expect, it } from "vitest";
import { DomainError } from "./domain-error.js";

class SampleRuleBrokenError extends DomainError {
  public readonly code = "SAMPLE_RULE_BROKEN";

  public constructor() {
    super("The sample rule was broken.");
  }
}

describe("DomainError", () => {
  it("keeps the message given by the subclass", () => {
    const error = new SampleRuleBrokenError();

    expect(error.message).toBe("The sample rule was broken.");
  });

  it("exposes the stable code of the subclass", () => {
    const error = new SampleRuleBrokenError();

    expect(error.code).toBe("SAMPLE_RULE_BROKEN");
  });

  it("is named after the subclass", () => {
    const error = new SampleRuleBrokenError();

    expect(error.name).toBe("SampleRuleBrokenError");
  });

  it("can be recognised as a DomainError", () => {
    const error: unknown = new SampleRuleBrokenError();

    expect(error).toBeInstanceOf(DomainError);
  });
});
