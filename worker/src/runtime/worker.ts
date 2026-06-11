import { tradeMindEngine } from "../core/engines/trademind.engine";
import { WorkerContext } from "./types";
import { WorkerLogger } from "./logger";

export class TradeMindWorker {
  async execute(
    context: WorkerContext
  ) {
    WorkerLogger.line();

    WorkerLogger.info(
      `Cycle : ${context.cycle}`
    );

    const analysis =
      tradeMindEngine.analyze(
        context.input
      );

    WorkerLogger.success(
      `Grade : ${analysis.confidence.grade}`
    );

    WorkerLogger.success(
      `Score : ${analysis.confidence.score}`
    );

    WorkerLogger.success(
      `Action : ${analysis.confidence.action}`
    );

    WorkerLogger.info(
      `Trend : ${analysis.market.trend}`
    );

    WorkerLogger.info(
      `Price : ${analysis.market.price}`
    );

    WorkerLogger.info(
      `Reasons`
    );

    analysis.confidence.reasons.forEach(
      (reason) =>
        WorkerLogger.info(`✓ ${reason}`)
    );

    WorkerLogger.line();

    return analysis;
  }
}

export const tradeMindWorker =
  new TradeMindWorker();