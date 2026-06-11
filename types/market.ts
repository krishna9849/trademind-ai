export interface MarketSnapshot {
  symbol: string;

  spotPrice: number;

  open: number;

  high: number;

  low: number;

  close: number;

  volume: number;

  timestamp: Date;
}

export interface HistoricalCandle {
  open: number;

  high: number;

  low: number;

  close: number;

  volume: number;

  timestamp: Date;
}