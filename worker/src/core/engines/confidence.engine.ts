import { MarketContext } from "../models/market.model";
import { IndicatorContext } from "../models/indicator.model";
import { OptionChainContext } from "../models/option-chain.model";
import { RiskContext } from "../models/risk.model";
import { ConfidenceContext } from "../models/confidence.model";

export interface ConfidenceInput {
  market: MarketContext;

  indicators: IndicatorContext;

  optionChain: OptionChainContext;

  risk: RiskContext;
}

export class ConfidenceEngine {
  analyze(
    input: ConfidenceInput
  ): ConfidenceContext {
    const reasons: string[] = [];

    let marketScore = 0;
    let indicatorScore = 0;
    let optionScore = 0;
    let riskScore = 0;
    let smartMoneyScore = 0;
    let timeScore = 5;

    if (input.market.trend === "BULLISH") {
      marketScore = 25;

      reasons.push("Bullish Market Structure");
    }

    if (input.market.trend === "BEARISH") {
      marketScore = 25;

      reasons.push("Bearish Market Structure");
    }

    if (
      input.indicators.ema20 >
      input.indicators.ema50
    ) {
      indicatorScore += 5;

      reasons.push("EMA Alignment");
    }

    if (
      input.indicators.rsi >= 55 &&
      input.indicators.rsi <= 70
    ) {
      indicatorScore += 5;

      reasons.push("Healthy RSI");
    }

    if (
      input.indicators.macd > 0
    ) {
      indicatorScore += 5;

      reasons.push("Positive MACD");
    }

    optionScore =
      Math.min(
        25,
        Math.round(
          input.optionChain.strength / 4
        )
      );

    if (
      input.optionChain.sentiment ===
      "BULLISH"
    ) {
      reasons.push(
        "Bullish Option Chain"
      );
    }

    if (
      input.optionChain.sentiment ===
      "BEARISH"
    ) {
      reasons.push(
        "Bearish Option Chain"
      );
    }

    if (
      input.optionChain.oiTrend ===
      "PUT_WRITING"
    ) {
      smartMoneyScore = 20;

      reasons.push(
        "Strong Put Writing"
      );
    }

    if (
      input.optionChain.oiTrend ===
      "CALL_WRITING"
    ) {
      smartMoneyScore = 20;

      reasons.push(
        "Strong Call Writing"
      );
    }

    if (input.risk.allowed) {
      riskScore = 10;

      reasons.push(
        "Risk Reward Accepted"
      );
    }

    const score =
      marketScore +
      indicatorScore +
      optionScore +
      riskScore +
      smartMoneyScore +
      timeScore;

    let grade:
      | "A+"
      | "A"
      | "B"
      | "C"
      | "REJECT" = "REJECT";

    if (score >= 95) {
      grade = "A+";
    } else if (score >= 85) {
      grade = "A";
    } else if (score >= 75) {
      grade = "B";
    } else if (score >= 60) {
      grade = "C";
    }

    let action:
      | "BUY_CALL"
      | "BUY_PUT"
      | "NO_TRADE" = "NO_TRADE";

    if (
      grade === "A+" ||
      grade === "A"
    ) {
      if (
        input.market.trend ===
        "BULLISH"
      ) {
        action = "BUY_CALL";
      }

      if (
        input.market.trend ===
        "BEARISH"
      ) {
        action = "BUY_PUT";
      }
    }

    return {
      score,

      grade,

      action,

      reasons,

      breakdown: {
        market: marketScore,

        indicators:
          indicatorScore,

        optionChain:
          optionScore,

        risk: riskScore,

        smartMoney:
          smartMoneyScore,

        time: timeScore,
      },
    };
  }
}

export const confidenceEngine =
  new ConfidenceEngine();