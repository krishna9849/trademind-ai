export function generateDecision(
  structure: string,
  score: number
) {
  if (
    structure === "BULLISH" &&
    score >= 75
  ) {
    return "BUY CALL";
  }

  if (
    structure === "BEARISH" &&
    score >= 75
  ) {
    return "BUY PUT";
  }

  return "NO TRADE";
}