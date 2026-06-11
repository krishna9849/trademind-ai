import { NextRequest, NextResponse } from "next/server";

import { kite } from "@/lib/kite";
import { brokerService } from "@/services/broker.service";

export async function GET(request: NextRequest) {
  try {
    const requestToken =
      request.nextUrl.searchParams.get("request_token");
console.log("Callback hit");
console.log("Request Token:", requestToken);
    if (!requestToken) {
      return NextResponse.json(
        {
          success: false,
          message: "Request token not found",
        },
        {
          status: 400,
        }
      );
    }

    const session = await kite.generateSession(
      requestToken,
      process.env.KITE_API_SECRET!
    );
console.log(session);
    // Zerodha access token is valid for the trading session.
    const expiresAt = new Date();
    expiresAt.setHours(23, 59, 59, 999);
console.log("Saving session...");
    await brokerService.saveSession({
      accessToken: session.access_token,
      publicToken: session.public_token,
      expiresAt,
    });
console.log("Session saved");
    return NextResponse.redirect(
      new URL("/dashboard", request.url)
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Broker login failed",
      },
      {
        status: 500,
      }
    );
  }
}