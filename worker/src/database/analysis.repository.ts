import { prisma } from "./prisma";

import { AnalysisContext } from "../core/models/analysis.model";

class AnalysisRepository {
  async save(
    analysis: AnalysisContext
  ) {
    return prisma.analysisSnapshot.create({
      data: {
        symbol: analysis.market.symbol,

        market: analysis.market,

        indicators: analysis.indicators,

        optionChain: analysis.optionChain,

        risk: analysis.risk,

        confidence: analysis.confidence,

        strategy: {
          id: analysis.strategyId,
          version: analysis.strategyVersion,
        },

        metadata: {
          analyzedAt:
            analysis.analyzedAt,
        },
      },
    });
  }
}

export const analysisRepository =
  new AnalysisRepository();