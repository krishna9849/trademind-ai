import { marketEngine } from "./market.engine";
import { indicatorEngine } from "./indicator.engine";
import { optionChainEngine } from "./option-chain.engine";
import { riskEngine } from "./risk.engine";
import { confidenceEngine } from "./confidence.engine";
import { StrategyConfig } from "../../config/strategy";
import { AnalysisContext } from "../models/analysis.model";

export interface Candle {
  open: number;

  high: number;

  low: number;

  close: number;

  volume: number;
}

export interface TradeMindInput {
  symbol: string;

  candles: Candle[];

  optionChain: {
    pcr: number;

    maxPain: number;

    atmStrike: number;

    totalCallOI: number;

    totalPutOI: number;

    totalCallVolume: number;

    totalPutVolume: number;

    iv: number;
  };

  capital: number;

  riskPercentage: number;
}

export class TradeMindEngine {
  analyze(
    input: TradeMindInput
  ): AnalysisContext {
    const market =
      marketEngine.analyze(
        input.symbol,
        input.candles
      );

    const indicators =
      indicatorEngine.analyze(
        input.candles
      );

    const optionChain =
      optionChainEngine.analyze(
        input.optionChain
      );

    const action =
      market.trend === "BULLISH"
        ? "BUY_CALL"
        : "BUY_PUT";

    const risk =
      riskEngine.analyze({
        capital:
          input.capital,

        riskPercentage:
          input.riskPercentage,

        entry:
          market.price,

        atr:
          indicators.atr,

        support:
          market.support,

        resistance:
          market.resistance,

        action,
      });

    const confidence =
      confidenceEngine.analyze({
        market,

        indicators,

        optionChain,

        risk,
      });

    return {
  strategyId: StrategyConfig.id,

  strategyVersion: StrategyConfig.version,

  market,

  indicators,

  optionChain,

  risk,

  confidence,

  analyzedAt: new Date(),
};
  }
}

export const tradeMindEngine =
  new TradeMindEngine();