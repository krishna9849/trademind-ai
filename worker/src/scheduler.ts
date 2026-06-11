import { Logger } from "./logger/logger";

function sleep(ms: number) {
  return new Promise((resolve) =>
    setTimeout(resolve, ms)
  );
}

export class Scheduler {
  async start(
    job: () => Promise<void>,
    interval = 60000
  ) {
    Logger.success("Scheduler Started");

    while (true) {
      const started = Date.now();

      try {
        await job();
      } catch (error) {
        console.error(error);
      }

      const duration =
        Date.now() - started;

      Logger.info(
        `Cycle Completed (${duration} ms)`
      );

      await sleep(interval);
    }
  }
}