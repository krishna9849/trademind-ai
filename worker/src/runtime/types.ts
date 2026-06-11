import { TradeMindInput } from "../core/engines/trademind.engine";

export interface WorkerContext {
  input: TradeMindInput;

  cycle: number;

  startedAt: Date;
}