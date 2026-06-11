export interface OptionChainData {
  pcr: number;

  maxPain: number;

  atmStrike: number;

  totalCallOI: number;

  totalPutOI: number;

  totalCallVolume: number;

  totalPutVolume: number;

  iv: number;
}

class OptionChainProvider {
  async get(
    spotPrice: number
  ): Promise<OptionChainData> {
    const strike =
      Math.round(
        spotPrice / 50
      ) * 50;

    /**
     * Temporary values.
     *
     * Next sprint:
     * NSE Option Chain
     * or Zerodha instruments
     */

    return {
      pcr: 1.08,

      maxPain: strike,

      atmStrike: strike,

      totalCallOI: 250000,

      totalPutOI: 340000,

      totalCallVolume: 180000,

      totalPutVolume: 290000,

      iv: 15,
    };
  }
}

export const optionChainProvider =
  new OptionChainProvider();