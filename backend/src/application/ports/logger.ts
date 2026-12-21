/** Extra facts to store with a log line, such as a request ID. Never put secrets here. */
export type LogContext = Readonly<Record<string, unknown>>;

/**
 * What the application needs from a logger.
 * Inner layers depend on this interface, never on a logging library.
 */
export interface Logger {
  debug(message: string, context?: LogContext): void;
  info(message: string, context?: LogContext): void;
  warn(message: string, context?: LogContext): void;
  error(message: string, context?: LogContext): void;
}
