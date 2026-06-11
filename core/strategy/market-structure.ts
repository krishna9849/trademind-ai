export type MarketStructure =
  | "BULLISH"
  | "BEARISH"
  | "SIDEWAYS";

interface Input {
  ema20: number;
  ema50: number;
  price: number;
  vwap: number;
}

export function determineMarketStructure(
  input: Input
): MarketStructure {
  if (
    input.price > input.vwap &&
    input.ema20 > input.ema50
  ) {
    return "BULLISH";
  }

  if (
    input.price < input.vwap &&
    input.ema20 < input.ema50
  ) {
    return "BEARISH";
  }

  return "SIDEWAYS";
}