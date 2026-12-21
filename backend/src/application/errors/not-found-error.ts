/** The requested thing does not exist. */
export class NotFoundError extends Error {
  public readonly code = "NOT_FOUND";

  public constructor(message: string) {
    super(message);
    this.name = "NotFoundError";
  }
}
