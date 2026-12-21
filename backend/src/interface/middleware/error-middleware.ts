import type { ErrorRequestHandler } from "express";
import { NotFoundError } from "../../application/errors/not-found-error.js";
import { UnauthorizedError } from "../../application/errors/unauthorized-error.js";
import { ValidationError } from "../../application/errors/validation-error.js";
import type { Logger } from "../../application/ports/logger.js";
import { DomainError } from "../../domain/errors/domain-error.js";
import type { ErrorResponseDto } from "../dto/error-response-dto.js";
import { HTTP_STATUS } from "../http-status.js";
import { getRequestId } from "./request-id-middleware.js";

const INTERNAL_ERROR_CODE = "INTERNAL_SERVER_ERROR";
const INTERNAL_ERROR_MESSAGE = "Something went wrong. Please try again later.";

interface ClientError {
  readonly status: number;
  readonly code: string;
  readonly message: string;
}

/** Errors caused by the caller. Their code and message are safe to send back. */
function findClientError(error: unknown): ClientError | undefined {
  if (error instanceof ValidationError) {
    return { status: HTTP_STATUS.BAD_REQUEST, ...describe(error) };
  }
  if (error instanceof UnauthorizedError) {
    return { status: HTTP_STATUS.UNAUTHORIZED, ...describe(error) };
  }
  if (error instanceof NotFoundError) {
    return { status: HTTP_STATUS.NOT_FOUND, ...describe(error) };
  }
  if (error instanceof DomainError) {
    return { status: HTTP_STATUS.CONFLICT, ...describe(error) };
  }
  return undefined;
}

function describe(error: { code: string; message: string }): {
  code: string;
  message: string;
} {
  return { code: error.code, message: error.message };
}

/**
 * The only place that builds error responses.
 * Anything that is not a known client error (including InfrastructureError) is logged
 * with the request ID and answered with a generic 500, so internal details never leak.
 */
export function createErrorMiddleware(logger: Logger): ErrorRequestHandler {
  return (error: unknown, _request, response, next): void => {
    if (response.headersSent) {
      // Part of the response is already on its way; let Express close the connection.
      next(error);
      return;
    }

    const clientError = findClientError(error);
    if (clientError !== undefined) {
      const body: ErrorResponseDto = {
        error: { code: clientError.code, message: clientError.message },
      };
      response.status(clientError.status).json(body);
      return;
    }

    logger.error("Unhandled error", {
      requestId: getRequestId(response),
      err: error,
    });
    const body: ErrorResponseDto = {
      error: { code: INTERNAL_ERROR_CODE, message: INTERNAL_ERROR_MESSAGE },
    };
    response.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json(body);
  };
}
