import { EAgentType } from "@entities/MarketModel";
import { NormalAgentFields } from "./NormalAgentFields";
import { RiskAgentFields } from "./RiskAgentFields";
import { StrategicAgentFields } from "./StrategicAgentFields";
import type { IAgentFieldsProps } from "./types";

type TAgentFieldsComponent = (props: IAgentFieldsProps) => React.JSX.Element;

export const AGENT_FIELDS: Record<EAgentType, TAgentFieldsComponent> = {
  [EAgentType.RISK]: RiskAgentFields,
  [EAgentType.NORMAL]: NormalAgentFields,
  [EAgentType.STRATEGIC]: StrategicAgentFields,
};
