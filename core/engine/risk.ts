export function calculateRisk(
  entry: number,
  stopLoss: number,
  target: number
) {
  const risk = entry - stopLoss;

  const reward = target - entry;

  return Number((reward / risk).toFixed(2));
}