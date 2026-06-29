import type { IMarketModelPoint } from "@entities/MarketModel";
import {
  CandlestickSeries,
  createChart,
  type IChartApi,
  type ISeriesApi,
  LineSeries,
  type MouseEventParams,
  type Time,
} from "lightweight-charts";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Tooltip, useTooltip } from "./components/Tooltip";
import {
  AVERAGE_LINE_SERIES_OPTIONS,
  CANDLESTICK_SERIES_OPTIONS,
  CHART_HEIGHT,
  CHART_OPTIONS,
  SELECTED_CANDLE_OPTIONS,
} from "./config";

import styles from "./styles.module.css";
import { mapPointToAverageLine } from "./utils/mapPointToAverageLine";
import { mapPointToCandle } from "./utils/mapPointToCandle";
import { mapTimeToIndex } from "./utils/mapTimeToIndex";

interface IProps {
  data: IMarketModelPoint[];
  selected?: IMarketModelPoint;
  onSelect?: (point: IMarketModelPoint) => void;
}

export const CandleStickChart = (props: IProps) => {
  const { data, selected, onSelect } = props;

  const [hovered, setHovered] = useState<IMarketModelPoint>();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const candleSeriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);
  const avgLineSeriesRef = useRef<ISeriesApi<"Line"> | null>(null);

  const { tooltip, tooltipRef } = useTooltip({ data, selected, hovered, containerRef, chartRef, candleSeriesRef });

  const candleData = useMemo(
    () =>
      data.map((point, index, arr) => {
        const base = mapPointToCandle(point, index, arr);

        if (selected?.id !== point.id) {
          return base;
        }

        return {
          ...base,
          ...SELECTED_CANDLE_OPTIONS,
        };
      }),
    [data, selected],
  );
  const avgLineData = useMemo(() => data.map(mapPointToAverageLine), [data]);

  const handleCandleClick = useCallback(
    (event: MouseEventParams<Time>) => {
      if (!event.time || !onSelect) {
        return;
      }

      const index = mapTimeToIndex(event.time, data);
      const point = data[index];

      if (!point) {
        return;
      }

      onSelect(point);
    },
    [data, onSelect],
  );

  const handleCandleHover = useCallback(
    (event: MouseEventParams<Time>) => {
      if (!event.time) {
        setHovered(undefined);
        return;
      }

      const index = mapTimeToIndex(event.time, data);
      const point = data[index];

      setHovered(point);
    },
    [data],
  );

  useEffect(() => {
    if (!containerRef.current) {
      return;
    }

    const chart = createChart(containerRef.current, CHART_OPTIONS);
    const series = chart.addSeries(CandlestickSeries, CANDLESTICK_SERIES_OPTIONS);
    const avgLineSeries = chart.addSeries(LineSeries, AVERAGE_LINE_SERIES_OPTIONS);

    chartRef.current = chart;
    candleSeriesRef.current = series;
    avgLineSeriesRef.current = avgLineSeries;
    chart.subscribeClick(handleCandleClick);
    chart.subscribeCrosshairMove(handleCandleHover);

    return () => {
      chart.unsubscribeClick(handleCandleClick);
      chart.unsubscribeCrosshairMove(handleCandleHover);
      chart.remove();

      chartRef.current = null;
      candleSeriesRef.current = null;
      avgLineSeriesRef.current = null;
    };
  }, [handleCandleClick, handleCandleHover]);

  useEffect(() => {
    candleSeriesRef.current?.setData(candleData);
  }, [candleData]);

  useEffect(() => {
    avgLineSeriesRef.current?.setData(avgLineData);
  }, [avgLineData]);

  // biome-ignore lint:correctness/useExhaustiveDependencies
  useEffect(() => {
    chartRef.current?.timeScale().fitContent();
  }, [data]);

  useEffect(() => {
    if (!containerRef.current || !chartRef.current) {
      return;
    }

    const observer = new ResizeObserver(() => {
      chartRef.current?.resize(containerRef.current!.clientWidth, CHART_HEIGHT);
    });

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div className={styles.root}>
      <div ref={containerRef} className={styles.container} />
      {tooltip && <Tooltip ref={tooltipRef} x={tooltip.x} y={tooltip.y} point={tooltip.point} />}
    </div>
  );
};
