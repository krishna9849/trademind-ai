export function qualifyTrade(
  trend: boolean,
  momentum: boolean,
  volume: boolean,
  rr: number
) {
  if (
    trend &&
    momentum &&
    volume &&
    rr >= 2
  ) {
    return true;
  }

  return false;
}