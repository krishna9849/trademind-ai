import { NextResponse } from "next/server";
import { analyzeService } from "@/services/analyze.service";

export async function GET() {
  try {
    const decision =
      await analyzeService.execute();

    return NextResponse.json({
      success: true,
      data: decision,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Analysis failed",
      },
      {
        status: 500,
      }
    );
  }
}