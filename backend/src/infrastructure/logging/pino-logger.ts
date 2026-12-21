import { pino, type DestinationStream, type Logger as Pino } from "pino";
import type { LogContext, Logger } from "../../application/ports/logger.js";

/** Writes structured (JSON) log lines using the pino library. */
export class PinoLogger implements Logger {
  private readonly pinoInstance: Pino;

  public constructor(level: string, destination?: DestinationStream) {
    this.pinoInstance = pino({ level }, destination);
  }

  public debug(message: string, context: LogContext = {}): void {
    this.pinoInstance.debug(context, message);
  }

  public info(message: string, context: LogContext = {}): void {
    this.pinoInstance.info(context, message);
  }

  public warn(message: string, context: LogContext = {}): void {
    this.pinoInstance.warn(context, message);
  }

  public error(message: string, context: LogContext = {}): void {
    this.pinoInstance.error(context, message);
  }
}
