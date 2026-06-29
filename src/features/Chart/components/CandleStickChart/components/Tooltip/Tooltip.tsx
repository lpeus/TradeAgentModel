import { Paper, Stack, Text } from "@mantine/core";
import { forwardRef, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { DEFAULT_TOOLTIP_HEIGHT, DEFAULT_TOOLTIP_WIDTH } from "./config";
import type { ITooltip } from "./types";

export const Tooltip = forwardRef<HTMLDivElement, ITooltip>((props, ref) => {
  const { x, y, point } = props;

  const { startPrice, endPrice, minPrice, maxPrice, avgPrice } = point;
  const { t } = useTranslation("chart", { keyPrefix: "candle.tooltip" });
  const avgNews = useMemo(() => point.news.reduce<number>((sum, v) => sum + v, 0) / point.news.length, [point.news]);

  return (
    <Paper
      ref={ref}
      withBorder
      shadow="md"
      p="sm"
      style={{
        position: "absolute",
        left: x,
        top: y,
        pointerEvents: "none",
        zIndex: 10,
        minWidth: DEFAULT_TOOLTIP_WIDTH,
        minHeight: DEFAULT_TOOLTIP_HEIGHT,
      }}
    >
      <Stack gap={4}>
        <Text size="xs">{t("open", { startPrice })}</Text>
        <Text size="xs">{t("close", { endPrice })}</Text>
        <Text size="xs">{t("min", { minPrice })}</Text>
        <Text size="xs">{t("max", { maxPrice })}</Text>
        <Text size="xs">{t("avg", { avgPrice })}</Text>
        <Text size="xs">{t("news", { avgNews })}</Text>
      </Stack>
    </Paper>
  );
});
