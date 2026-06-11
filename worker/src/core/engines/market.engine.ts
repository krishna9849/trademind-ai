import { MarketContext } from "../models/market.model";
import { Trend } from "../types/trading.types";

export interface Candle {
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export class MarketEngine {
  analyze(
    symbol: string,
    candles: Candle[]
  ): MarketContext {
    if (candles.length < 20) {
      throw new Error("Minimum 20 candles required");
    }

    const latest = candles[candles.length - 1];

    const highs = candles.map((c) => c.high);

    const lows = candles.map((c) => c.low);

    const support = Math.min(...lows.slice(-10));

    const resistance = Math.max(...highs.slice(-10));

    const previous = candles[candles.length - 2];

    let trend: Trend = "SIDEWAYS";

    if (
      latest.close > previous.close &&
      latest.high > previous.high &&
      latest.low > previous.low
    ) {
      trend = "BULLISH";
    }

    if (
      latest.close < previous.close &&
      latest.high < previous.high &&
      latest.low < previous.low
    ) {
      trend = "BEARISH";
    }

    return {
      symbol,

      price: latest.close,

      open: latest.open,

      high: latest.high,

      low: latest.low,

      close: latest.close,

      trend,

      support,

      resistance,
    };
  }
}

export const marketEngine =
  new MarketEngine();