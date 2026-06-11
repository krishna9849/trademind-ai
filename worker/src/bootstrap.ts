import { validateEnv } from "./config/env";
import { Logger } from "./logger/logger";
import { brokerService } from "./database/broker.service";

export async function bootstrap() {
  validateEnv();

  Logger.success(
    "Environment Loaded"
  );

  const session =
    await brokerService.getSession();

  Logger.success(
    "Broker Session Loaded"
  );

  Logger.info(
    `Access Token : ${session.accessToken.substring(
      0,
      12
    )}...`
  );

  Logger.info(
    "Worker Bootstrapped"
  );
}