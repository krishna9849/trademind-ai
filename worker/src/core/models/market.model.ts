import { Trend } from "../types/trading.types";

export interface MarketContext {
  symbol: string;

  price: number;

  open: number;

  high: number;

  low: number;

  close: number;

  trend: Trend;

  support: number;

  resistance: number;
}