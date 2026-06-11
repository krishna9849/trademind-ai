import { kite } from "@/lib/kite";
import { brokerService } from "./broker.service";
import { MARKET } from "@/lib/constants";

export interface Candle {
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  timestamp: Date;
}

class MarketService {
  async getHistorical5Minute(): Promise<Candle[]> {
    const accessToken =
      await brokerService.getValidAccessToken();

    if (!accessToken) {
      throw new Error("Broker session expired");
    }

    kite.setAccessToken(accessToken);

    const to = new Date();

    const from = new Date();

    from.setDate(from.getDate() - 5);

    const response = await kite.getHistoricalData(
      MARKET.NIFTY.TOKEN,
      "5minute",
      from,
      to
    );

    return response.map((item: any) => ({
      open: item.open,
      high: item.high,
      low: item.low,
      close: item.close,
      volume: item.volume,
      timestamp: new Date(item.date),
    }));
  }

  async getQuote() {
    const accessToken =
      await brokerService.getValidAccessToken();

    if (!accessToken) {
      throw new Error("Broker session expired");
    }

    kite.setAccessToken(accessToken);

    const quote = await kite.getQuote([
      "NSE:NIFTY 50",
    ]);

    return quote["NSE:NIFTY 50"];
  }
}

export const marketService =
  new MarketService();