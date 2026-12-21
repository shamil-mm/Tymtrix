import type { LogContext, Logger } from "../../application/ports/logger.js";

export interface LogEntry {
  readonly level: "debug" | "info" | "warn" | "error";
  readonly message: string;
  readonly context: LogContext;
}

/** Keeps log entries in memory so tests can check what was logged. */
export class InMemoryLogger implements Logger {
  public readonly entries: LogEntry[] = [];

  public debug(message: string, context: LogContext = {}): void {
    this.entries.push({ level: "debug", message, context });
  }

  public info(message: string, context: LogContext = {}): void {
    this.entries.push({ level: "info", message, context });
  }

  public warn(message: string, context: LogContext = {}): void {
    this.entries.push({ level: "warn", message, context });
  }

  public error(message: string, context: LogContext = {}): void {
    this.entries.push({ level: "error", message, context });
  }
}
