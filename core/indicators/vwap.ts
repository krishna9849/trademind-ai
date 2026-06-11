interface Candle {
  high: number;
  low: number;
  close: number;
  volume: number;
}

export function calculateVWAP(
  candles: Candle[]
): number {
  let pv = 0;

  let volume = 0;

  candles.forEach((candle) => {
    const typical =
      (candle.high + candle.low + candle.close) / 3;

    pv += typical * candle.volume;

    volume += candle.volume;
  });

  if (!volume) {
    return 0;
  }

  return Number((pv / volume).toFixed(2));
}