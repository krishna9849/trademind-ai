import { MarketContext } from "./market.model";
import { IndicatorContext } from "./indicator.model";
import { OptionChainContext } from "./option-chain.model";
import { RiskContext } from "./risk.model";
import { ConfidenceContext } from "./confidence.model";

export interface AnalysisContext {
  strategyId: string;

  strategyVersion: string;

  market: MarketContext;

  indicators: IndicatorContext;

  optionChain: OptionChainContext;

  risk: RiskContext;

  confidence: ConfidenceContext;

  analyzedAt: Date;
}