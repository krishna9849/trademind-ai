export function calculateAverageVolume(
  volumes: number[]
): number {
  if (!volumes.length) {
    return 0;
  }

  const total = volumes.reduce((a, b) => a + b, 0);

  return Number((total / volumes.length).toFixed(2));
}