import {
  RiskContext,
  RiskInput,
} from "../models/risk.model";

export class RiskEngine {
  analyze(
    input: RiskInput
  ): RiskContext {
    const reasons: string[] = [];

    let stopLoss =
      input.action === "BUY_CALL"
        ? input.entry - input.atr
        : input.entry + input.atr;

    if (
      input.action === "BUY_CALL"
    ) {
      stopLoss = Math.min(
        stopLoss,
        input.support
      );
    }

    if (
      input.action === "BUY_PUT"
    ) {
      stopLoss = Math.max(
        stopLoss,
        input.resistance
      );
    }

    const risk =
      Math.abs(
        input.entry - stopLoss
      );

    const target1 =
      input.action === "BUY_CALL"
        ? input.entry + risk * 2
        : input.entry - risk * 2;

    const target2 =
      input.action === "BUY_CALL"
        ? input.entry + risk * 3
        : input.entry - risk * 3;

    const target3 =
      input.action === "BUY_CALL"
        ? input.entry + risk * 4
        : input.entry - risk * 4;

    const capitalRisk =
      input.capital *
      (input.riskPercentage / 100);

    const quantity = Math.max(
      1,
      Math.floor(capitalRisk / risk)
    );

    const rr =
      Math.abs(
        target1 - input.entry
      ) / risk;

    let allowed = true;

    if (rr < 2) {
      allowed = false;

      reasons.push(
        "Risk Reward below 1:2"
      );
    }

    if (quantity <= 0) {
      allowed = false;

      reasons.push(
        "Position Size Invalid"
      );
    }

    return {
      entry: Number(
        input.entry.toFixed(2)
      ),

      stopLoss: Number(
        stopLoss.toFixed(2)
      ),

      target1: Number(
        target1.toFixed(2)
      ),

      target2: Number(
        target2.toFixed(2)
      ),

      target3: Number(
        target3.toFixed(2)
      ),

      riskPerTrade: Number(
        capitalRisk.toFixed(2)
      ),

      riskReward: Number(
        rr.toFixed(2)
      ),

      quantity,

      allowed,

      reasons,
    };
  }
}

export const riskEngine =
  new RiskEngine();