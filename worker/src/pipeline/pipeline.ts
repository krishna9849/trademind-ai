import { marketProvider } from "../providers/market.provider";
import { optionChainProvider } from "../providers/option-chain.provider";
import { tradeMindEngine } from "../core/engines";

export class TradeMindPipeline {
  async execute() {
    const symbol = "NSE:NIFTY 50";

    const instrumentToken = 256265;

    const quote =
      await marketProvider.getQuote(symbol);

    const candles =
      await marketProvider.getHistoricalCandles(
        instrumentToken
      );

    const optionChain =
      await optionChainProvider.get(
        quote.last_price
      );

    const analysis =
      tradeMindEngine.analyze({
        symbol,
        candles,
        optionChain,
        capital: 100000,
        riskPercentage: 1,
      });

    return analysis;
  }
}

export const tradeMindPipeline =
  new TradeMindPipeline();