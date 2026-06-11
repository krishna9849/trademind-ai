import { prisma } from "@/lib/prisma";

class TradeService {
  async getActiveTrade() {
    return prisma.activeTrade.findFirst({
      where: {
        status: "ACTIVE",
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async createTrade(data: {
    symbol: string;
    action: string;
    confidence: number;
    entry: number;
    stopLoss: number;
    target1: number;
    target2: number;
    target3: number;
    trailingStop: number;
  }) {
    return prisma.activeTrade.create({
      data: {
        ...data,
        currentPrice: data.entry,
      },
    });
  }

  async updatePrice(
    id: string,
    price: number
  ) {
    return prisma.activeTrade.update({
      where: {
        id,
      },
      data: {
        currentPrice: price,
        pnl: price,
      },
    });
  }

  async closeTrade(id: string) {
    return prisma.activeTrade.update({
      where: {
        id,
      },
      data: {
        status: "CLOSED",
      },
    });
  }
}

export const tradeService =
  new TradeService();