export class Logger {
  static info(message: string) {
    console.log(
      `[${new Date().toISOString()}] INFO  ${message}`
    );
  }

  static error(message: string) {
    console.log(
      `[${new Date().toISOString()}] ERROR ${message}`
    );
  }

  static success(message: string) {
    console.log(
      `[${new Date().toISOString()}] SUCCESS ${message}`
    );
  }
}