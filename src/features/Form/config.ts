import { EAgentType } from "@entities/MarketModel";
import type { IFormData, IFormValues } from "./types";

export const INITIAL_FORM_VALUES: IFormValues = {
  startPrice: undefined,
  numberOfLaunches: undefined,
  numberOfTransactions: undefined,
  agents: [
    {
      type: EAgentType.RISK,
      count: undefined,
    },
    {
      type: EAgentType.NORMAL,
      count: undefined,
      lastTransactions: undefined,
    },
    {
      type: EAgentType.STRATEGIC,
      count: undefined,
      lastTransactions: undefined,
      lastNews: undefined,
    },
  ],
};

export const DEFAULT_FORM_DATA: IFormData = {
  startPrice: 0,
  numberOfLaunches: 0,
  numberOfTransactions: 0,
  agents: [
    {
      type: EAgentType.RISK,
      count: 0,
    },
    {
      type: EAgentType.NORMAL,
      count: 0,
      lastTransactions: 0,
    },
    {
      type: EAgentType.STRATEGIC,
      count: 0,
      lastTransactions: 0,
      lastNews: 0,
    },
  ],
};
