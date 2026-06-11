import "dotenv/config";

import { ntfyService } from "./notification";

async function main() {
  await ntfyService.send(
    "TradeMind AI",
    `
🟢 BUY CALL

Grade : A+

Confidence : 94%

Entry : 24856

SL : 24820

Target : 24940
`
  );
}

main();