import { getIndicators } from "./indicator.service";

export interface TradeDecision {
  action: "BUY CALL" | "BUY PUT" | "NO TRADE";
  confidence: number;
  marketStructure: "Bullish" | "Bearish" | "Sideways";
  entry: number;
  stopLoss: number;
  target1: number;
  target2: number;
  target3: number;
  reasons: string[];
}

export async function generateTradeDecision(): Promise<TradeDecision> {
  const indicators = await getIndicators();

  const bullish =
    indicators.ema20 > indicators.ema50 &&
    indicators.rsi > 55 &&
    indicators.vwap < indicators.ema20;

  if (bullish) {
    return {
      action: "BUY CALL",
      confidence: 82,
      marketStructure: "Bullish",
      entry: 251.5,
      stopLoss: 245.2,
      target1: 260,
      target2: 268,
      target3: 276,
      reasons: [
        "EMA20 above EMA50",
        "RSI above 55",
        "VWAP support confirmed",
      ],
    };
  }

  return {
    action: "NO TRADE",
    confidence: 40,
    marketStructure: "Sideways",
    entry: 0,
    stopLoss: 0,
    target1: 0,
    target2: 0,
    target3: 0,
    reasons: ["Checklist not satisfied"],
  };
}