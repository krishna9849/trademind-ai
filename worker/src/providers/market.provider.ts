import { KiteConnect } from "kiteconnect";

import { brokerService } from "../database/broker.service";
import { env } from "../config/env";

export interface Candle {
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

class MarketProvider {
  private kite = new KiteConnect({
    api_key: env.KITE_API_KEY,
  });

  private async client() {
    const session =
      await brokerService.getSession();

    this.kite.setAccessToken(
      session.accessToken
    );

    return this.kite;
  }

  async getQuote(symbol: string) {
    const kite =
      await this.client();

    const quote =
      await kite.getQuote([
        symbol,
      ]);

    return quote[symbol];
  }

  async getHistoricalCandles(
    instrumentToken: number,
    interval:
      | "5minute"
      | "15minute"
      | "30minute"
      | "60minute" = "5minute"
  ): Promise<Candle[]> {
    const kite =
      await this.client();

    const to = new Date();

    const from = new Date();

    from.setDate(
      from.getDate() - 10
    );

    const response =
      await kite.getHistoricalData(
        instrumentToken,
        interval,
        from,
        to
      );

    return response.map(
      (candle: any) => ({
        open: candle.open,
        high: candle.high,
        low: candle.low,
        close: candle.close,
        volume: candle.volume,
      })
    );
  }
}

export const marketProvider =
  new MarketProvider();