import { NextResponse } from "next/server";

import { analyzeService } from "@/services/analyze.service";
import { tradeService } from "@/services/trade.service";

export async function GET() {
  try {
    const analysis = await analyzeService.execute();

    const activeTrade =
      await tradeService.getActiveTrade();

    if (
      !activeTrade &&
      analysis.action !== "NO TRADE"
    ) {
      await tradeService.createTrade({
        symbol: "NIFTY",
        action: analysis.action,
        confidence: analysis.confidence,
        entry: analysis.entry,
        stopLoss: analysis.stopLoss,
        target1: analysis.target1,
        target2: analysis.target2,
        target3: analysis.target3,
        trailingStop: analysis.trailingStop,
      });
    }

    return NextResponse.json({
      success: true,
      data: analysis,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}