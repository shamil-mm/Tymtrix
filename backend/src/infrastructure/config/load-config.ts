import { z } from "zod";
import { InfrastructureError } from "../../application/errors/infrastructure-error.js";

const DEFAULT_PORT = 4000;
const MIN_PORT = 1;
const MAX_PORT = 65535;

const NODE_ENVIRONMENTS = ["development", "test", "production"] as const;
const LOG_LEVELS = [
  "fatal",
  "error",
  "warn",
  "info",
  "debug",
  "trace",
  "silent",
] as const;

const environmentSchema = z.object({
  NODE_ENV: z.enum(NODE_ENVIRONMENTS).default("development"),
  PORT: z.coerce
    .number()
    .int()
    .min(MIN_PORT)
    .max(MAX_PORT)
    .default(DEFAULT_PORT),
  LOG_LEVEL: z.enum(LOG_LEVELS).default("info"),
});

export interface AppConfig {
  readonly nodeEnv: (typeof NODE_ENVIRONMENTS)[number];
  readonly port: number;
  readonly logLevel: (typeof LOG_LEVELS)[number];
}

/**
 * Reads and validates environment variables once, at startup.
 * The rest of the code receives an AppConfig and never touches process.env.
 */
export function loadConfig(
  environment: Record<string, string | undefined>,
): AppConfig {
  const result = environmentSchema.safeParse(environment);

  if (!result.success) {
    // Only names and reasons are reported, never values, because values can be secrets.
    const problems = result.error.issues
      .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
      .join("; ");
    throw new InfrastructureError(`Invalid environment variables. ${problems}`);
  }

  return {
    nodeEnv: result.data.NODE_ENV,
    port: result.data.PORT,
    logLevel: result.data.LOG_LEVEL,
  };
}
