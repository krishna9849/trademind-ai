import { NextResponse } from "next/server";

import { historyService } from "@/services/history.service";

export async function GET() {
  try {
    const history =
      await historyService.getHistory();

    return NextResponse.json({
      success: true,
      data: history,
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