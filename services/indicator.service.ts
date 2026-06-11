export interface IndicatorData {
  ema20: number;
  ema50: number;
  vwap: number;
  rsi: number;
  macd: number;
  atr: number;
  volumeAverage: number;
}

export async function getIndicators(): Promise<IndicatorData> {
  return {
    ema20: 24810,
    ema50: 24760,
    vwap: 24825,
    rsi: 62,
    macd: 45,
    atr: 110,
    volumeAverage: 1.35,
  };
}