export class WorkerLogger {
  static line() {
    console.log(
      "======================================================"
    );
  }

  static info(message: string) {
    console.log(
      `[INFO] ${new Date().toLocaleString()} : ${message}`
    );
  }

  static success(message: string) {
    console.log(
      `[SUCCESS] ${new Date().toLocaleString()} : ${message}`
    );
  }

  static error(message: string) {
    console.log(
      `[ERROR] ${new Date().toLocaleString()} : ${message}`
    );
  }
}