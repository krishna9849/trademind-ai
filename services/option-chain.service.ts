import { kite } from "@/lib/kite";
import { brokerService } from "./broker.service";

class OptionChainService {
  async getNiftyOptionChain() {
    const token = await brokerService.getValidAccessToken();

    if (!token) {
      throw new Error("Broker session expired");
    }

    kite.setAccessToken(token);

    const instruments = await kite.getInstruments("NFO");

    // Filter only NIFTY options
    const nifty = instruments.filter(
      (item) =>
        item.name === "NIFTY" &&
        item.segment === "NFO-OPT"
    );

    return nifty;
  }
}

export const optionChainService =
  new OptionChainService();