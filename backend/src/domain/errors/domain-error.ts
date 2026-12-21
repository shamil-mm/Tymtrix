/**
 * Base class for broken business rules, such as ordering a watch that is out of stock.
 * Each subclass sets a stable code that clients can rely on.
 */
export abstract class DomainError extends Error {
  public abstract readonly code: string;

  protected constructor(message: string) {
    super(message);
    this.name = new.target.name;
  }
}
