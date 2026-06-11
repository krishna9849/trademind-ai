import { marketService } from "./market.service";
import { tradingEngineService } from "./trading-engine.service";



class AnalyzeService {
  async execute() {
    const candles =
      await marketService.getHistorical5Minute();

    return await tradingEngineService.analyze(
      candles
    );
  }
}

export const analyzeService =
  new AnalyzeService();