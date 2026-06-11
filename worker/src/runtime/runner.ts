import { tradeMindPipeline } from "../pipeline/pipeline";
import { WorkerLogger } from "./logger";
import { analysisRepository } from "../database/analysis.repository";
export class WorkerRunner {
  async run() {
    try {
      const analysis =
        await tradeMindPipeline.execute();

        await analysisRepository.save(
  analysis
);

      WorkerLogger.line();

      WorkerLogger.success(
        `${analysis.confidence.grade} | ${analysis.confidence.score}`
      );

      WorkerLogger.info(
        analysis.confidence.action
      );

      WorkerLogger.info(
        analysis.market.price.toString()
      );

      analysis.confidence.reasons.forEach(
        (reason) =>
          WorkerLogger.info(reason)
      );

      WorkerLogger.line();

      return analysis;
    } catch (error) {
      console.error(error);

      return null;
    }
  }
}

export const workerRunner =
  new WorkerRunner();