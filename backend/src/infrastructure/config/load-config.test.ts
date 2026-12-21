import { describe, expect, it } from "vitest";
import { InfrastructureError } from "../../application/errors/infrastructure-error.js";
import { loadConfig } from "./load-config.js";

describe("loadConfig", () => {
  it("uses the defaults when no variables are set", () => {
    const config = loadConfig({});

    expect(config).toEqual({
      nodeEnv: "development",
      port: 4000,
      logLevel: "info",
    });
  });

  it("reads the values that are set", () => {
    const config = loadConfig({
      NODE_ENV: "production",
      PORT: "8080",
      LOG_LEVEL: "warn",
    });

    expect(config).toEqual({
      nodeEnv: "production",
      port: 8080,
      logLevel: "warn",
    });
  });

  it("rejects a port that is not a number", () => {
    const act = (): unknown => loadConfig({ PORT: "not-a-number" });

    expect(act).toThrow(InfrastructureError);
  });

  it("rejects a port outside the valid range", () => {
    const act = (): unknown => loadConfig({ PORT: "70000" });

    expect(act).toThrow(InfrastructureError);
  });

  it("rejects an unknown NODE_ENV", () => {
    const act = (): unknown => loadConfig({ NODE_ENV: "staging" });

    expect(act).toThrow(InfrastructureError);
  });

  it("rejects an unknown LOG_LEVEL", () => {
    const act = (): unknown => loadConfig({ LOG_LEVEL: "loud" });

    expect(act).toThrow(InfrastructureError);
  });

  it("names the invalid variable in the error message", () => {
    const act = (): unknown => loadConfig({ PORT: "not-a-number" });

    expect(act).toThrow(/PORT/);
  });

  it("does not put the invalid value in the error message", () => {
    const act = (): unknown => loadConfig({ LOG_LEVEL: "secret-value" });

    expect(act).not.toThrow(/secret-value/);
  });
});
