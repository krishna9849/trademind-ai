export type TradeAction =
  | "BUY CALL"
  | "BUY PUT"
  | "NO TRADE";

export interface IndicatorValues {
  ema20: number;
  ema50: number;
  rsi: number;
  macd: number;
  atr: number;
  vwap: number;
  averageVolume: number;
}

export interface TradingDecision {
  action: TradeAction;

  confidence: number;

  marketStructure:
    | "BULLISH"
    | "BEARISH"
    | "SIDEWAYS";

  entry: number;

  stopLoss: number;

  target1: number;

  target2: number;

  target3: number;

  trailingStop: number;

  riskReward: number;

  reasons: string[];
}