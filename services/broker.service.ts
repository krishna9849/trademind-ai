import { prisma } from "../lib/prisma";

export interface SaveBrokerSessionInput {
  accessToken: string;
  publicToken?: string | null;
  expiresAt: Date;
}

class BrokerService {
  /**
   * Get active broker session
   */
  async getActiveSession() {
    return prisma.brokerSession.findFirst({
      where: {
        isActive: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  /**
   * Mark all existing sessions as inactive
   */
  async clearSessions() {
    await prisma.brokerSession.updateMany({
      data: {
        isActive: false,
      },
    });
  }

  /**
   * Save new broker session
   */
  async saveSession(data: SaveBrokerSessionInput) {
    await this.clearSessions();

    return prisma.brokerSession.create({
      data: {
        accessToken: data.accessToken,
        publicToken: data.publicToken,
        loginDate: new Date(),
        expiresAt: data.expiresAt,
        isActive: true,
      },
    });
  }

  /**
   * Get valid access token
   */
  async getValidAccessToken(): Promise<string | null> {
    const session = await this.getActiveSession();

    if (!session) {
      return null;
    }

    if (session.expiresAt < new Date()) {
      await this.clearSessions();
      return null;
    }

    return session.accessToken;
  }

  /**
   * Check login status
   */
  async isLoggedIn(): Promise<boolean> {
    const token = await this.getValidAccessToken();

    return token !== null;
  }

  /**
   * Logout broker
   */
  async logout() {
    await this.clearSessions();
  }
}

export const brokerService = new BrokerService();