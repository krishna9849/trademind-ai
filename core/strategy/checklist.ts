interface ChecklistInput {
  structure: string;
  rsi: number;
  macd: number;
  volume: number;
  averageVolume: number;
}

export function evaluateChecklist(
  input: ChecklistInput
) {
  const checks = {
    marketStructure:
      input.structure !== "SIDEWAYS",

    rsi:
      input.rsi > 55 &&
      input.rsi < 75,

    macd:
      input.macd > 0,

    volume:
      input.volume >
      input.averageVolume,
  };

  const passed =
    Object.values(checks).filter(Boolean).length;

  return {
    checks,
    score: passed * 25,
  };
}