import { prisma } from "./prisma";

export interface BrokerSession {
  accessToken: string;
  publicToken: string | null;
}

class BrokerService {
  async getSession(): Promise<BrokerSession> {
    const session =
      await prisma.brokerSession.findFirst({
        orderBy: {
          createdAt: "desc",
        },
      });

    if (!session) {
      throw new Error(
        "No Broker Session Found"
      );
    }

    return {
      accessToken: session.accessToken,
      publicToken: session.publicToken,
    };
  }
}

export const brokerService =
  new BrokerService();