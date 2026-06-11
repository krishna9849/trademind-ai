import { IndicatorContext } from "../models/indicator.model";

export interface Candle {
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export class IndicatorEngine {
  analyze(
    candles: Candle[]
  ): IndicatorContext {
    if (candles.length < 50) {
      throw new Error(
        "Minimum 50 candles required"
      );
    }

    const closes = candles.map((c) => c.close);

    const volumes = candles.map((c) => c.volume);

    const ema20 = this.calculateEMA(
      closes,
      20
    );

    const ema50 = this.calculateEMA(
      closes,
      50
    );

    const rsi = this.calculateRSI(
      closes,
      14
    );

    const macd = this.calculateMACD(
      closes
    );

    const atr = this.calculateATR(
      candles,
      14
    );

    const vwap = this.calculateVWAP(
      candles
    );

    const averageVolume =
      this.calculateAverageVolume(
        volumes,
        20
      );

    return {
      ema20,

      ema50,

      rsi,

      macd,

      atr,

      vwap,

      averageVolume,
    };
  }

  private calculateEMA(
    values: number[],
    period: number
  ): number {
    const multiplier =
      2 / (period + 1);

    let ema = values[0];

    for (let i = 1; i < values.length; i++) {
      ema =
        (values[i] - ema) *
          multiplier +
        ema;
    }

    return Number(ema.toFixed(2));
  }

  private calculateRSI(
    closes: number[],
    period: number
  ): number {
    let gain = 0;

    let loss = 0;

    for (
      let i = closes.length - period;
      i < closes.length;
      i++
    ) {
      const diff =
        closes[i] - closes[i - 1];

      if (diff > 0) {
        gain += diff;
      } else {
        loss += Math.abs(diff);
      }
    }

    if (loss === 0) {
      return 100;
    }

    const rs = gain / loss;

    return Number(
      (
        100 -
        100 / (1 + rs)
      ).toFixed(2)
    );
  }

  private calculateMACD(
    closes: number[]
  ): number {
    const ema12 =
      this.calculateEMA(closes, 12);

    const ema26 =
      this.calculateEMA(closes, 26);

    return Number(
      (ema12 - ema26).toFixed(2)
    );
  }

  private calculateATR(
    candles: Candle[],
    period: number
  ): number {
    const trs: number[] = [];

    for (
      let i = 1;
      i < candles.length;
      i++
    ) {
      const current =
        candles[i];

      const previous =
        candles[i - 1];

      const tr = Math.max(
        current.high - current.low,

        Math.abs(
          current.high -
            previous.close
        ),

        Math.abs(
          current.low -
            previous.close
        )
      );

      trs.push(tr);
    }

    const last =
      trs.slice(-period);

    const atr =
      last.reduce(
        (a, b) => a + b,
        0
      ) / period;

    return Number(
      atr.toFixed(2)
    );
  }

  private calculateVWAP(
    candles: Candle[]
  ): number {
    let pv = 0;

    let volume = 0;

    candles.forEach((candle) => {
      const typical =
        (candle.high +
          candle.low +
          candle.close) /
        3;

      pv +=
        typical *
        candle.volume;

      volume +=
        candle.volume;
    });

    return Number(
      (pv / volume).toFixed(2)
    );
  }

  private calculateAverageVolume(
    volumes: number[],
    period: number
  ): number {
    const values =
      volumes.slice(-period);

    return Number(
      (
        values.reduce(
          (a, b) => a + b,
          0
        ) / period
      ).toFixed(2)
    );
  }
}

export const indicatorEngine =
  new IndicatorEngine();