import { prisma } from "@/lib/prisma";

import { calculateEMA } from "@/core/indicators/ema";
import { calculateRSI } from "@/core/indicators/rsi";
import { calculateMACD } from "@/core/indicators/macd";
import { calculateATR } from "@/core/indicators/atr";
import { calculateVWAP } from "@/core/indicators/vwap";
import { calculateAverageVolume } from "@/core/indicators/volume";

export interface Candle {
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

class TradingEngineService {
  async analyze(candles: Candle[]) {
    if (!candles.length) {
      throw new Error("No candles found");
    }

    const closes = candles.map((c) => c.close);
    const volumes = candles.map((c) => c.volume);

    const ema20 = calculateEMA(closes, 20);
    const ema50 = calculateEMA(closes, 50);
    const rsi = calculateRSI(closes);
    const macd = calculateMACD(closes);
    const atr = calculateATR(candles);
    const vwap = calculateVWAP(candles);
    const averageVolume =
      calculateAverageVolume(volumes);

    const price = closes[closes.length - 1];
    const volume = volumes[volumes.length - 1];

    let confidence = 0;

    const reasons: string[] = [];

    if (ema20 > ema50) {
      confidence += 20;
      reasons.push("EMA20 above EMA50");
    }

    if (price > vwap) {
      confidence += 15;
      reasons.push("Price above VWAP");
    }

    if (rsi > 55 && rsi < 75) {
      confidence += 15;
      reasons.push("Healthy RSI");
    }

    if (macd > 0) {
      confidence += 15;
      reasons.push("Positive MACD");
    }

    if (volume > averageVolume) {
      confidence += 10;
      reasons.push("Volume confirmation");
    }

    const marketStructure =
      ema20 > ema50
        ? "BULLISH"
        : ema20 < ema50
        ? "BEARISH"
        : "SIDEWAYS";

    if (marketStructure !== "SIDEWAYS") {
      confidence += 10;
    }

    confidence += 5;

    let action = "NO TRADE";

    if (
      confidence >= 80 &&
      marketStructure === "BULLISH"
    ) {
      action = "BUY CALL";
    }

    if (
      confidence >= 80 &&
      marketStructure === "BEARISH"
    ) {
      action = "BUY PUT";
    }

    const result = {
      symbol: "NIFTY",

      price,

      ema20,
      ema50,
      rsi,
      macd,
      atr,
      vwap,
      averageVolume,

      confidence,

      action,

      marketStructure,

      entry: price,

      stopLoss: Number((price - atr).toFixed(2)),

      target1: Number((price + atr).toFixed(2)),

      target2: Number((price + atr * 2).toFixed(2)),

      target3: Number((price + atr * 3).toFixed(2)),

      trailingStop: Number(
        (price - atr / 2).toFixed(2)
      ),

      reasons,
    };

    await prisma.analysisSnapshot.create({
      data: result,
    });

    return result;
  }
}

export const tradingEngineService =
  new TradingEngineService();