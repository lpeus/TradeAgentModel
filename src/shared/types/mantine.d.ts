import "@mantine/core";

declare module "@mantine/core" {
  export interface MantineThemeOther {
    chart: {
      background: string;
      text: string;
      grid: string;

      averageLine: string;

      candle: {
        up: string;
        down: string;

        upTransparent: string;
        downTransparent: string;

        selected: string;
      };

      line: {
        price: string;
        news: string;
      };

      agents: {
        risk: string;
        normal: string;
        strategic: string;
      };
    };
  }
}
