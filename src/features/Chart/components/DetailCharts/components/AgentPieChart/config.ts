import { EAgentType } from "@entities/MarketModel";

export const AGENT_COLORS: Record<EAgentType, string> = {
  [EAgentType.RISK]: "#8571F4",
  [EAgentType.NORMAL]: "#C686F8",
  [EAgentType.STRATEGIC]: "#45D0EE",
};
