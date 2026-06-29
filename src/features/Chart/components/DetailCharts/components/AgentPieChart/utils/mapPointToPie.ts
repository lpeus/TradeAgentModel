import type { IAgentStat } from "@entities/MarketModel";
import type { PieChartCell } from "@mantine/charts";
import type { TFunction } from "i18next";
import { AGENT_COLORS } from "../config";

export const mapPointToPie =
  (t: TFunction) =>
  (agent: IAgentStat): PieChartCell => ({
    key: agent.type,
    name: t(`legend.${agent.type}`),
    value: agent.capital,
    color: AGENT_COLORS[agent.type],
  });
