import type { EAgentType } from "./enums";

interface IRiskAgent {
  type: EAgentType.RISK;
  count: number;
}

interface INormalAgent {
  type: EAgentType.NORMAL;
  count: number;
  lastTransactions: number;
}

interface IStrategicAgent {
  type: EAgentType.STRATEGIC;
  count: number;
  lastTransactions: number;
  lastNews: number;
}

export type TAgent = IRiskAgent | INormalAgent | IStrategicAgent;

export type TNewsValue = -1 | 0 | 1;

export interface IAgentStat {
  type: EAgentType;
  capital: number;
}

export interface IMarketModelPoint {
  id: number;
  avgPrice: number;
  maxPrice: number;
  minPrice: number;
  startPrice: number;
  endPrice: number;
  prices: number[];
  news: TNewsValue[];
  agentsStatStart: IAgentStat[];
  agentsStatEnd: IAgentStat[];
}
