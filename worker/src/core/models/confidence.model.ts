import {
  TradeAction,
  TradeGrade,
} from "../types/trading.types";

export interface ConfidenceBreakdown {
  market: number;

  indicators: number;

  optionChain: number;

  risk: number;

  smartMoney: number;

  time: number;
}

export interface ConfidenceContext {
  score: number;

  grade: TradeGrade;

  action: TradeAction;

  reasons: string[];

  breakdown: ConfidenceBreakdown;
}