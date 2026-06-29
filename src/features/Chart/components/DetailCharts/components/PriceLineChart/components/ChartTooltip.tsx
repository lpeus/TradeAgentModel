import { getFilteredChartTooltipPayload, type ChartTooltipProps as IProps } from "@mantine/charts";
import { Group, Paper, Text, ThemeIcon } from "@mantine/core";
import { useTranslation } from "react-i18next";

export const ChartTooltip = (props: IProps) => {
  const { payload, label } = props;
  const { t } = useTranslation();

  if (!payload) {
    return null;
  }

  const filteredPayload = getFilteredChartTooltipPayload(payload);

  const priceItem = filteredPayload.find((item) => item.name === "price");
  const {
    color: priceColor,
    payload: { price },
  } = priceItem ?? { payload: {} };

  const newsItem = filteredPayload.find((item) => item.name === "news");
  const {
    color: newsColor,
    payload: { rawNews },
  } = newsItem ?? { payload: {} };

  return (
    <Paper px="md" py="sm" withBorder shadow="md">
      <Text fw={500} mb={5}>
        {t("chart:line.tooltip.label", { label })}
      </Text>

      {priceItem ? (
        <Group gap="xs" wrap="nowrap">
          <ThemeIcon size={10} radius="xl" color={priceColor} variant="filled" />
          <Text fz="sm">{t("chart:line.tooltip.price", { price })}</Text>
        </Group>
      ) : null}

      {newsItem ? (
        <Group gap="xs" wrap="nowrap">
          <ThemeIcon size={10} radius="xl" color={newsColor} variant="filled" />
          <Text fz="sm">{t("chart:line.tooltip.news", { news: rawNews })}</Text>
        </Group>
      ) : null}
    </Paper>
  );
};
