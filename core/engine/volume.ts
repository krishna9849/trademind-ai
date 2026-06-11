export function analyzeVolume(
  currentVolume: number,
  averageVolume: number
) {
  return currentVolume > averageVolume;
}