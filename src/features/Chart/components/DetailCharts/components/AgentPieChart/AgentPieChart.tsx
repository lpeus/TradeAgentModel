import type { IAgentStat } from "@entities/MarketModel";
import { PieChart } from "@mantine/charts";
import { Card, Stack, Title } from "@mantine/core";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { PieLegend } from "./components/PieLegend";
import { mapPointToPie } from "./utils/mapPointToPie";

interface IProps {
  data: IAgentStat[];
  title?: string;
}

export const AgentPieChart = (props: IProps) => {
  const { data, title } = props;
  const { t } = useTranslation("chart", {
    keyPrefix: "pie",
  });
  const chartData = useMemo(() => data.map(mapPointToPie(t)), [data, t]);

  const valueFormatter = (value: number) => {
    return t("valueFormat", { value });
  };

  return (
    <Card shadow="sm" padding="lg" withBorder>
      <Stack align="center">
        <Title order={3} size={18}>
          {title}
        </Title>
        <PieLegend data={chartData} />
        <PieChart data={chartData} valueFormatter={valueFormatter} />
      </Stack>
    </Card>
  );
};
