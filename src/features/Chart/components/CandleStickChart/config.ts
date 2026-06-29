import { THEME } from "@shared/theme";
import {
  type CandlestickData,
  type CandlestickSeriesOptions,
  type ChartOptions,
  CrosshairMode,
  type DeepPartial,
  type LineSeriesOptions,
  type Time,
} from "lightweight-charts";

const CHART_THEME = THEME.other?.chart;

export const CHART_HEIGHT = 600;

export const CHART_OPTIONS = ((chartTheme): DeepPartial<ChartOptions> => {
  if (!chartTheme) {
    return {};
  }

  return {
    layout: {
      attributionLogo: false,
      background: {
        color: chartTheme.background,
      },
      textColor: chartTheme.text,
    },

    grid: {
      vertLines: {
        visible: false,
      },

      horzLines: {
        color: chartTheme.grid,
      },
    },

    crosshair: {
      mode: CrosshairMode.Normal,

      vertLine: {
        labelBackgroundColor: chartTheme.averageLine,
      },

      horzLine: {
        labelBackgroundColor: chartTheme.averageLine,
      },
    },

    rightPriceScale: {
      borderVisible: false,
    },

    localization: {
      timeFormatter: (time: Time) => Number(time).toFixed(2),
    },

    timeScale: {
      borderVisible: false,
      fixLeftEdge: true,
      fixRightEdge: true,

      tickMarkFormatter: (time: Time) => Number(time).toFixed(2),
    },
  };
})(CHART_THEME);

export const CANDLESTICK_SERIES_OPTIONS = ((candleTheme): DeepPartial<CandlestickSeriesOptions> => {
  if (!candleTheme) {
    return {};
  }

  return {
    upColor: candleTheme.upTransparent,
    downColor: candleTheme.downTransparent,

    borderUpColor: candleTheme.up,
    borderDownColor: candleTheme.down,

    borderVisible: true,

    wickUpColor: candleTheme.up,
    wickDownColor: candleTheme.down,
  };
})(CHART_THEME?.candle);

export const AVERAGE_LINE_SERIES_OPTIONS: DeepPartial<LineSeriesOptions> = {
  color: CHART_THEME?.averageLine,

  lineWidth: 2,

  pointMarkersVisible: true,
  pointMarkersRadius: 4,

  crosshairMarkerVisible: true,

  priceLineVisible: false,
  lastValueVisible: false,
};

export const SELECTED_CANDLE_OPTIONS = ((candleTheme): Partial<CandlestickData<Time>> => {
  if (!candleTheme) {
    return {};
  }

  return {
    borderColor: candleTheme.selected,
    wickColor: candleTheme.selected,
  };
})(CHART_THEME?.candle);

// TODO:: update theme vars AgentPieChart
