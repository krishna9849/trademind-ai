import "dotenv/config";

import { bootstrap } from "./bootstrap";
import { scheduler } from "./runtime/scheduler";
import { workerRunner } from "./runtime/runner";

async function start() {
  await bootstrap();

  await scheduler.start(
    async () => {
      await workerRunner.run();
    },
    60000
  );
}

start().catch(console.error);