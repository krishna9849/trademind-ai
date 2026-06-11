import {
  OITrend,
  OptionChainContext,
} from "../models/option-chain.model";

import { Trend } from "../types/trading.types";

export interface OptionChainInput {
  pcr: number;

  maxPain: number;

  atmStrike: number;

  totalCallOI: number;

  totalPutOI: number;

  totalCallVolume: number;

  totalPutVolume: number;

  iv: number;
}

export class OptionChainEngine {
  analyze(
    input: OptionChainInput
  ): OptionChainContext {
    let sentiment: Trend = "SIDEWAYS";

    let oiTrend: OITrend = "NEUTRAL";

    let strength = 50;

    if (input.pcr > 1) {
      sentiment = "BULLISH";

      strength += 10;
    }

    if (input.pcr < 0.8) {
      sentiment = "BEARISH";

      strength += 10;
    }

    if (
      input.totalPutOI >
      input.totalCallOI
    ) {
      oiTrend = "PUT_WRITING";

      strength += 15;
    }

    if (
      input.totalCallOI >
      input.totalPutOI
    ) {
      oiTrend = "CALL_WRITING";

      strength += 15;
    }

    if (
      input.totalPutVolume >
      input.totalCallVolume
    ) {
      strength += 10;
    }

    if (input.iv > 25) {
      strength -= 10;
    }

    strength = Math.max(
      0,
      Math.min(100, strength)
    );

    return {
      pcr: input.pcr,

      maxPain: input.maxPain,

      atmStrike: input.atmStrike,

      totalCallOI: input.totalCallOI,

      totalPutOI: input.totalPutOI,

      totalCallVolume:
        input.totalCallVolume,

      totalPutVolume:
        input.totalPutVolume,

      iv: input.iv,

      oiTrend,

      sentiment,

      strength,
    };
  }
}

export const optionChainEngine =
  new OptionChainEngine();