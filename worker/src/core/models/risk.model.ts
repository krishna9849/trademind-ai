export interface RiskInput {
  capital: number;

  riskPercentage: number;

  entry: number;

  atr: number;

  support: number;

  resistance: number;

  action: "BUY_CALL" | "BUY_PUT";
}

export interface RiskContext {
  entry: number;

  stopLoss: number;

  target1: number;

  target2: number;

  target3: number;

  riskPerTrade: number;

  riskReward: number;

  quantity: number;

  allowed: boolean;

  reasons: string[];
}