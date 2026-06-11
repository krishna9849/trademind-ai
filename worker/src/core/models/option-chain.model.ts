import { Trend } from "../types/trading.types";

export type OITrend =
  | "CALL_WRITING"
  | "PUT_WRITING"
  | "CALL_UNWINDING"
  | "PUT_UNWINDING"
  | "NEUTRAL";

export interface OptionChainContext {
  pcr: number;

  maxPain: number;

  atmStrike: number;

  totalCallOI: number;

  totalPutOI: number;

  totalCallVolume: number;

  totalPutVolume: number;

  iv: number;

  oiTrend: OITrend;

  sentiment: Trend;

  strength: number;
}