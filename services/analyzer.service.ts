import { calculateEMA } from "@/core/indicators/ema";
import { calculateVWAP } from "@/core/indicators/vwap";
import { calculateRSI } from "@/core/indicators/rsi";
import { calculateMACD } from "@/core/indicators/macd";
import { calculateATR } from "@/core/indicators/atr";
import { calculateAverageVolume } from "@/core/indicators/volume";

export interface AnalysisInput {
  candles: {
    open: number;
    high: number;
    low: number;
    close: number;
    volume: number;
  }[];
}

class AnalyzerService {
  analyze(input: AnalysisInput) {
    const closes = input.candles.map((c) => c.close);

    const volumes = input.candles.map((c) => c.volume);

    const ema20 = calculateEMA(closes, 20);

    const ema50 = calculateEMA(closes, 50);

    const vwap = calculateVWAP(input.candles);

    const rsi = calculateRSI(closes);

    const macd = calculateMACD(closes);

    const atr = calculateATR(input.candles);

    const averageVolume =
      calculateAverageVolume(volumes);

    let score = 0;

    const reasons: string[] = [];

    if (ema20 > ema50) {
      score += 20;
      reasons.push("EMA20 above EMA50");
    }

    if (closes.at(-1)! > vwap) {
      score += 15;
      reasons.push("Price above VWAP");
    }

    if (rsi > 55 && rsi < 75) {
      score += 15;
      reasons.push("Healthy RSI momentum");
    }

    if (macd > 0) {
      score += 15;
      reasons.push("Positive MACD");
    }

    if (
      volumes.at(-1)! >
      averageVolume
    ) {
      score += 10;
      reasons.push("Volume above average");
    }

    const structure =
      ema20 > ema50
        ? "Bullish"
        : ema20 < ema50
        ? "Bearish"
        : "Sideways";

    if (structure !== "Sideways") {
      score += 10;
    }

    score += 5;

    let action: "BUY CALL" | "BUY PUT" | "NO TRADE";

    if (score >= 85 && structure === "Bullish") {
      action = "BUY CALL";
    } else if (
      score >= 85 &&
      structure === "Bearish"
    ) {
      action = "BUY PUT";
    } else {
      action = "NO TRADE";
    }

    const lastPrice = closes.at(-1)!;

    return {
      action,

      confidence: score,

      marketStructure: structure,

      indicators: {
        ema20,
        ema50,
        vwap,
        rsi,
        macd,
        atr,
        averageVolume,
      },

      entry: lastPrice,

      stopLoss: Number(
        (lastPrice - atr).toFixed(2)
      ),

      target1: Number(
        (lastPrice + atr).toFixed(2)
      ),

      target2: Number(
        (lastPrice + atr * 2).toFixed(2)
      ),

      target3: Number(
        (lastPrice + atr * 3).toFixed(2)
      ),

      trailingStop: Number(
        (lastPrice - atr / 2).toFixed(2)
      ),

      reasons,
    };
  }
}

export const analyzerService =
  new AnalyzerService();