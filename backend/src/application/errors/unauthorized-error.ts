/** The caller is not logged in. */
export class UnauthorizedError extends Error {
  public readonly code = "UNAUTHORIZED";

  public constructor(message: string) {
    super(message);
    this.name = "UnauthorizedError";
  }
}
