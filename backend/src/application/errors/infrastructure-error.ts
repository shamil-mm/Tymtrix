/**
 * Something outside the application failed, such as the database or the payment provider.
 * The original failure is kept as `cause` so the logs show what really happened.
 */
export class InfrastructureError extends Error {
  public readonly code = "INFRASTRUCTURE_ERROR";

  public constructor(message: string, cause?: unknown) {
    super(message, { cause });
    this.name = "InfrastructureError";
  }
}
