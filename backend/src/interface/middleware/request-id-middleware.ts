import { randomUUID } from "node:crypto";
import type { NextFunction, Request, Response } from "express";

const REQUEST_ID_HEADER = "X-Request-Id";
const REQUEST_ID_LOCAL = "requestId";

/**
 * Gives every request a unique ID and returns it in a response header,
 * so an error a customer reports can be matched to its log line.
 */
export function requestIdMiddleware(
  _request: Request,
  response: Response,
  next: NextFunction,
): void {
  const requestId = randomUUID();
  response.locals[REQUEST_ID_LOCAL] = requestId;
  response.setHeader(REQUEST_ID_HEADER, requestId);
  next();
}

export function getRequestId(response: Response): string | undefined {
  const requestId: unknown = response.locals[REQUEST_ID_LOCAL];
  return typeof requestId === "string" ? requestId : undefined;
}
