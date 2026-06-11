export class Scheduler {
  async start(
    job: () => Promise<void>,
    interval = 60000
  ) {
    while (true) {
      try {
        await job();
      } catch (error) {
        console.error(error);
      }

      await new Promise((resolve) =>
        setTimeout(resolve, interval)
      );
    }
  }
}

export const scheduler =
  new Scheduler();