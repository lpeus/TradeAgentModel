import type { EAgentType } from "../enums";
import type { TNewsValue } from "../types";

interface IRiskResponseAgent {
  type: EAgentType.RISK;
  count: number;
}

interface INormalResponseAgent {
  type: EAgentType.NORMAL;
  count: number;
  lastTransactions: number;
}

interface IStrategicResponseAgent {
  type: EAgentType.STRATEGIC;
  count: number;
  lastTransactions: number;
  lastNews: number;
}

export type TResponseAgent = IRiskResponseAgent | INormalResponseAgent | IStrategicResponseAgent;

export interface IAgentResponseStat {
  type: EAgentType;
  capital: number;
}

export interface IMarketModelResponsePoint {
  avg_price: number;
  max_price: number;
  min_price: number;
  start_price: number;
  end_price: number;
  prices: number[];
  news: TNewsValue[];
  agents_stat_start: IAgentResponseStat[];
  agents_stat_end: IAgentResponseStat[];
}

export interface IStartMarketModelRequest {
  start_price: number;
  number_of_launches: number;
  number_of_transactions: number;
  agents: TResponseAgent[];
}

export interface IStartMarketModelResponse {
  data: IMarketModelResponsePoint[];
}
