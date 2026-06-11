import { NextResponse } from "next/server";

import { marketService } from "@/services/market.service";

export async function GET() {
  try {
    const candles =
      await marketService.getHistorical5Minute();

    return NextResponse.json({
      success: true,
      data: candles,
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