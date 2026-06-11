import { KiteConnect } from "kiteconnect";

import { env } from "../config/env";
import { Logger } from "../logger/logger";
import { brokerService } from "../database/broker.service";

class MarketService {
  private kite: KiteConnect;

  constructor() {
    this.kite = new KiteConnect({
      api_key: env.KITE_API_KEY,
    });
  }

  async getKite() {
    const session =
      await brokerService.getSession();

    this.kite.setAccessToken(
      session.accessToken
    );

    return this.kite;
  }

  async getQuote() {
    const kite = await this.getKite();

    const quote =
      await kite.getQuote([
        "NSE:NIFTY 50",
      ]);

    Logger.success(
      "Quote Received"
    );

    return quote["NSE:NIFTY 50"];
  }

  async getHistorical() {
    const kite =
      await this.getKite();

    const to = new Date();

    const from = new Date();

    from.setDate(
      from.getDate() - 5
    );

    return kite.getHistoricalData(
      256265,
      "5minute",
      from,
      to
    );
  }
}

export const marketService =
  new MarketService();