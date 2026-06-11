import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";

interface AddTradeInput {
  symbol: string;
  action: string;
  confidence: number;
  entry: number;
  exit: number;
  stopLoss: number;
  target1: number;
  target2: number;
  target3: number;
  pnl: number;
  status: string;
  reasons: Prisma.InputJsonValue;
  openedAt: Date;
  closedAt: Date;
}

class HistoryService {
  async getHistory(limit = 50) {
    return prisma.tradeHistory.findMany({
      orderBy: {
        createdAt: "desc",
      },
      take: limit,
    });
  }

  async addTrade(data: AddTradeInput) {
    return prisma.tradeHistory.create({
      data: {
        symbol: data.symbol,
        action: data.action,
        confidence: data.confidence,
        entry: data.entry,
        exit: data.exit,
        stopLoss: data.stopLoss,
        target1: data.target1,
        target2: data.target2,
        target3: data.target3,
        pnl: data.pnl,
        status: data.status,
        reasons: data.reasons,
        openedAt: data.openedAt,
        closedAt: data.closedAt,
      },
    });
  }
}

export const historyService = new HistoryService();