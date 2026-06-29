import type { IMarketModelPoint } from "@entities/MarketModel";
import type { IChartApi, ISeriesApi } from "lightweight-charts";
import { useEffect, useMemo, useRef, useState } from "react";
import { mapPointToCandle } from "../../../../utils/mapPointToCandle";
import { DEFAULT_TOOLTIP_HEIGHT, DEFAULT_TOOLTIP_WIDTH } from "../../config";
import type { ITooltip } from "../../types";
import { getSafeTooltipPosition } from "./utils/getSafeTooltipPosition";

interface IParams {
  data: IMarketModelPoint[];
  selected?: IMarketModelPoint;
  hovered?: IMarketModelPoint;
  containerRef: React.RefObject<HTMLDivElement | null>;
  chartRef: React.RefObject<IChartApi | null>;
  candleSeriesRef: React.RefObject<ISeriesApi<"Candlestick"> | null>;
}

export const useTooltip = ({ data, selected, hovered, containerRef, chartRef, candleSeriesRef }: IParams) => {
  const tooltipRef = useRef<HTMLDivElement>(null);

  const [tooltip, setTooltip] = useState<ITooltip | null>(null);

  const pointIndexMap = useMemo(() => new Map(data.map((point, index) => [point.id, index])), [data]);

  useEffect(() => {
    const activePoint = hovered || selected;

    if (!activePoint) {
      return;
    }

    const index = pointIndexMap.get(activePoint.id);

    if (index == null) {
      return;
    }

    const candle = mapPointToCandle(activePoint, index, data);

    const x = chartRef.current?.timeScale().timeToCoordinate(candle.time);
    const y = candleSeriesRef.current?.priceToCoordinate(Math.min(activePoint.startPrice, activePoint.endPrice));

    const container = containerRef.current;

    if (x == null || y == null || !container) {
      return;
    }

    const rect = tooltipRef.current?.getBoundingClientRect();

    const width = rect?.width ?? DEFAULT_TOOLTIP_WIDTH;
    const height = rect?.height ?? DEFAULT_TOOLTIP_HEIGHT;

    const position = getSafeTooltipPosition(x, y, container, width, height);

    setTooltip({
      x: position.x,
      y: position.y,
      point: activePoint,
    });
  }, [hovered, selected, pointIndexMap, data, chartRef, candleSeriesRef, containerRef]);

  return {
    tooltip,
    tooltipRef,
  };
};
