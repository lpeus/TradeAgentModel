import { LineChart } from "@mantine/charts";
import { useMantineTheme } from "@mantine/core";
import { useTranslation } from "react-i18next";
import { ChartTooltip } from "./components/ChartTooltip";
import { getTickFormatter } from "./utils/getTickFormatter";

interface IProps {
  prices: number[];
  news: number[];
  max: number;
  min: number;
}

export const PriceLineChart = (props: IProps) => {
  const { prices, news, max, min } = props;

  const theme = useMantineTheme();
  const { t } = useTranslation("chart", {
    keyPrefix: "line",
  });

  const chartData = prices.map((price, index) => ({
    index: index + 1,
    price,
    news: min + (((news[index] ?? 0) + 1) / 2) * (max - min),
    rawNews: news[index] ?? 0,
  }));

  return (
    <LineChart
      h={300}
      unit="$"
      data={chartData}
      dataKey="index"
      xAxisLabel={t("xAxis")}
      yAxisLabel={t("yAxis")}
      series={[
        { label: t("legend.price"), name: "price", color: theme.other.chart.line.price },
        { label: t("legend.news"), name: "news", color: theme.other.chart.line.news },
      ]}
      yAxisProps={{
        domain: [min / 1.2, max * 1.2],
        tickFormatter: (value) => value.toFixed(2),
        dx: 15,
      }}
      xAxisProps={{
        tickFormatter: getTickFormatter(chartData.length),
      }}
      tooltipProps={{
        content: ({ label, payload }) => <ChartTooltip label={label} payload={payload} />,
      }}
    />
  );
};
