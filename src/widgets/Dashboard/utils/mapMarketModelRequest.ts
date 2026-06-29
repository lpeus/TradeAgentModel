import type { TAgent } from "@entities/MarketModel";
import { EAgentType } from "@entities/MarketModel";
import type { IStartMarketModelRequest, TResponseAgent } from "@entities/MarketModel/api";
import type { IFormData } from "@features/Form";

const mapAgentRequest = (agent: TAgent): TResponseAgent => {
  switch (agent.type) {
    case EAgentType.RISK:
      return {
        type: agent.type,
        count: agent.count,
      };

    case EAgentType.NORMAL:
      return {
        type: agent.type,
        count: agent.count,
        lastTransactions: agent.lastTransactions,
      };

    case EAgentType.STRATEGIC:
      return {
        type: agent.type,
        count: agent.count,
        lastTransactions: agent.lastTransactions,
        lastNews: agent.lastNews,
      };

    default: {
      const _exhaustive: never = agent;
      return _exhaustive;
    }
  }
};

export const mapMarketModelRequest = (data: IFormData): IStartMarketModelRequest => {
  return {
    start_price: data.startPrice,
    number_of_launches: data.numberOfLaunches,
    number_of_transactions: data.numberOfTransactions,
    agents: data.agents.map(mapAgentRequest),
  };
};
