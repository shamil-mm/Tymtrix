import { loadConfig } from "./infrastructure/config/load-config.js";
import { PinoLogger } from "./infrastructure/logging/pino-logger.js";
import { createApp } from "./interface/create-app.js";

// Composition root: the only place that creates concrete classes and wires them together.
const config = loadConfig(process.env);
const logger = new PinoLogger(config.logLevel);
const app = createApp({ logger });

app.listen(config.port, (error?: Error) => {
  if (error !== undefined) {
    logger.error("Backend failed to start", { port: config.port, err: error });
    process.exitCode = 1;
    return;
  }
  logger.info("Backend listening", {
    port: config.port,
    nodeEnv: config.nodeEnv,
  });
});
