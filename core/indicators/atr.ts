interface Candle {
  high: number;
  low: number;
  close: number;
}

export function calculateATR(
  candles: Candle[],
  period = 14
): number {
  if (candles.length < period + 1) {
    return 0;
  }

  const trs: number[] = [];

  for (let i = 1; i < candles.length; i++) {
    const current = candles[i];
    const previous = candles[i - 1];

    const tr = Math.max(
      current.high - current.low,
      Math.abs(current.high - previous.close),
      Math.abs(current.low - previous.close)
    );

    trs.push(tr);
  }

  const atr =
    trs.slice(-period).reduce((a, b) => a + b, 0) / period;

  return Number(atr.toFixed(2));
}