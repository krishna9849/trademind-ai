export function roundPrice(
  value: number
): number {
  return Number(value.toFixed(2));
}

export function percentage(
  previous: number,
  current: number
): number {
  return Number(
    (
      ((current - previous) / previous) *
      100
    ).toFixed(2)
  );
}