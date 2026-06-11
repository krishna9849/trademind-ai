import { NextResponse } from "next/server";

import { tradeService } from "@/services/trade.service";

export async function GET() {
  try {
    const trade =
      await tradeService.getActiveTrade();

    return NextResponse.json({
      success: true,
      data: trade,
    });
  } catch {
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