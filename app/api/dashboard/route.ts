import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const analysis =
      await prisma.analysisSnapshot.findFirst({
        orderBy: {
          createdAt: "desc",
        },
      });

    const activeTrade =
      await prisma.activeTrade.findFirst({
        where: {
          status: "ACTIVE",
        },
      });

    const history =
      await prisma.tradeHistory.findMany({
        orderBy: {
          createdAt: "desc",
        },
        take: 10,
      });

    return NextResponse.json({
      success: true,
      analysis,
      activeTrade,
      history,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        analysis: null,
        activeTrade: null,
        history: [],
      },
      {
        status: 500,
      }
    );
  }
}