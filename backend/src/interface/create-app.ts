import express, { type Express } from "express";
import type { Logger } from "../application/ports/logger.js";
import { createErrorMiddleware } from "./middleware/error-middleware.js";
import { notFoundMiddleware } from "./middleware/not-found-middleware.js";
import { requestIdMiddleware } from "./middleware/request-id-middleware.js";
import { createHealthRouter } from "./routes/health-route.js";

const API_PREFIX = "/api/v1";

export interface AppDependencies {
  readonly logger: Logger;
}

/**
 * Builds the Express app without starting it, so tests can call it directly.
 * Order matters: routes first, then the not-found handler, then the error middleware last.
 */
export function createApp(dependencies: AppDependencies): Express {
  const app = express();
  app.disable("x-powered-by");

  app.use(requestIdMiddleware);
  app.use(API_PREFIX, createHealthRouter());
  app.use(notFoundMiddleware);
  app.use(createErrorMiddleware(dependencies.logger));

  return app;
}
