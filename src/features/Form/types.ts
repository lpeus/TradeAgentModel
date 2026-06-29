import type { TAgent } from "@entities/MarketModel";
import type { PartialExcept } from "@shared/types";

type TPartialAgent = PartialExcept<TAgent, "type">;

export interface IFormValues {
  startPrice?: number;
  numberOfLaunches?: number;
  numberOfTransactions?: number;
  agents: TPartialAgent[];
}

export interface IFormData {
  startPrice: number;
  numberOfLaunches: number;
  numberOfTransactions: number;
  agents: TAgent[];
}
