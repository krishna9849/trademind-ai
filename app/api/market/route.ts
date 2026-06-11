import { NextResponse } from "next/server";
import { marketService } from "@/services/market.service";

export async function GET() {
  try {
    const quote = await marketService.getQuote();

    return NextResponse.json({
      success: true,
      data: quote,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch market data",
      },
      {
        status: 500,
      }
    );
  }
}