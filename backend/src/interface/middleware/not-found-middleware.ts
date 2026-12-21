import { NotFoundError } from "../../application/errors/not-found-error.js";

/** Runs when no route matched. The error middleware turns the error into a 404 response. */
export function notFoundMiddleware(): never {
  throw new NotFoundError("Route not found.");
}
