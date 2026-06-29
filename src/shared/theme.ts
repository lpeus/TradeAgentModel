import { createTheme, DEFAULT_THEME, type MantineThemeOverride, rgba } from "@mantine/core";

const purple = DEFAULT_THEME.colors.violet[5];
const cyan = DEFAULT_THEME.colors.cyan[5];
const pink = DEFAULT_THEME.colors.grape[4];
const blue = DEFAULT_THEME.colors.blue[6];

export const THEME: MantineThemeOverride = createTheme({
  primaryColor: "blue",

  colors: {
    brandPurple: [
      "#f3efff",
      "#e2d9ff",
      "#c5b0ff",
      "#a787ff",
      "#8d67fa",
      "#8571F4",
      "#735de0",
      "#6049cc",
      "#4d36b8",
      "#3a24a3",
    ],

    brandCyan: [
      "#e9fcff",
      "#cff7ff",
      "#9feeff",
      "#6fe5ff",
      "#4fdcff",
      "#45D0EE",
      "#2bb7d4",
      "#149eba",
      "#0086a1",
      "#006f88",
    ],

    brandPink: [
      "#f8ebff",
      "#efd3ff",
      "#dfa5ff",
      "#cf74ff",
      "#c04cff",
      "#C686F8",
      "#a965d6",
      "#9247b5",
      "#7b2d94",
      "#651674",
    ],
  },

  other: {
    chart: {
      background: "#ffffff",
      text: "#8e8e93",
      grid: "#f1f4f9",

      averageLine: blue,

      candle: {
        up: cyan,
        down: purple,

        upTransparent: rgba(cyan, 0.3),
        downTransparent: rgba(purple, 0.3),

        selected: "#ff4d4f",
      },

      line: {
        price: purple,
        news: cyan,
      },

      agents: {
        risk: purple,
        normal: pink,
        strategic: cyan,
      },
    },
  },

  components: {
    LineChart: {
      defaultProps: {
        gridAxis: "xy",
        withDots: false,
        withLegend: true,
        withXAxis: true,
        withYAxis: true,
        legendProps: { verticalAlign: "bottom" },
      },
    },
    PieChart: {
      defaultProps: {
        strokeWidth: 2,
        withLabels: true,
        withTooltip: true,
        labelsPosition: "inside",
        labelsType: "percent",
        tooltipDataSource: "segment",
      },
    },
  },
});
