export function analyzeMomentum(
  rsi: number,
  macd: number
) {
  return {
    bullish:
      rsi > 55 &&
      macd > 0,

    bearish:
      rsi < 45 &&
      macd < 0,
  };
}