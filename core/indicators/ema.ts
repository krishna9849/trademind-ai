export function calculateEMA(
  values: number[],
  period: number
): number {
  if (values.length < period) {
    return 0;
  }

  const multiplier = 2 / (period + 1);

  let ema =
    values.slice(0, period).reduce((a, b) => a + b, 0) /
    period;

  for (let i = period; i < values.length; i++) {
    ema =
      (values[i] - ema) * multiplier +
      ema;
  }

  return Number(ema.toFixed(2));
}