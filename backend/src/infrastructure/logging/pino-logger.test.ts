import { describe, expect, it } from "vitest";
import { PinoLogger } from "./pino-logger.js";

class CapturingDestination {
  public readonly lines: string[] = [];

  public write(line: string): void {
    this.lines.push(line);
  }
}

describe("PinoLogger", () => {
  it("writes the message", () => {
    const destination = new CapturingDestination();
    const logger = new PinoLogger("info", destination);

    logger.info("Backend listening");

    expect(destination.lines[0]).toContain('"msg":"Backend listening"');
  });

  it("writes the context next to the message", () => {
    const destination = new CapturingDestination();
    const logger = new PinoLogger("info", destination);

    logger.info("Backend listening", { port: 4000 });

    expect(destination.lines[0]).toContain('"port":4000');
  });

  it("skips messages below the configured level", () => {
    const destination = new CapturingDestination();
    const logger = new PinoLogger("warn", destination);

    logger.info("Backend listening");

    expect(destination.lines).toHaveLength(0);
  });

  it("writes errors at the error level", () => {
    const destination = new CapturingDestination();
    const logger = new PinoLogger("info", destination);

    logger.error("Unexpected error");

    expect(destination.lines[0]).toContain('"level":50');
  });
});
