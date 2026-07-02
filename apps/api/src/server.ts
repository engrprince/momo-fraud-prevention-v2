import { createApp } from "./app.ts";
import { env } from "./config/env.ts";
import { logger } from "./config/logger.ts";

const app = createApp();

app.listen(env.API_PORT, () => {
  logger.info("api_started", { port: env.API_PORT });
});
