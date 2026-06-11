export function analyzeTrend(
  price: number,
  ema20: number,
  ema50: number,
  vwap: number
) {
  return {
    bullish:
      price > vwap &&
      ema20 > ema50,

    bearish:
      price < vwap &&
      ema20 < ema50,
  };
}