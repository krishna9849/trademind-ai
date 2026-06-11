import { calculateEMA } from "./ema";

export function calculateMACD(closes: number[]) {
  const ema12 = calculateEMA(closes, 12);

  const ema26 = calculateEMA(closes, 26);

  const macd = ema12 - ema26;

  return Number(macd.toFixed(2));
}