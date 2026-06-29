import { EAgentType } from "../enums";
import type { IMarketModelResponsePoint } from "./types";

export const mockData: IMarketModelResponsePoint[] = [
  {
    avg_price: 102,
    max_price: 112,
    min_price: 91,
    start_price: 96,
    end_price: 106,
    prices: [
      95, 97, 99, 101, 103, 105, 104, 102, 100, 98, 99, 101, 103, 106, 108, 107, 105, 103, 101, 100, 102, 104, 106, 109,
      111, 110, 108, 106, 104, 103, 105, 107, 109, 110, 108, 106, 105, 103, 102, 101, 103, 105, 107, 109, 108, 106, 104,
      102, 101, 106,
    ],
    news: [
      1, 0, -1, 0, 1, 1, 0, -1, 0, 1, 0, -1, -1, 0, 1, 0, 1, 1, 0, -1, 0, 1, 0, -1, 1, 0, 0, 1, -1, 0, 1, 1, 0, -1, 0,
      1, 0, -1, -1, 0, 1, 0, 1, 0, -1, 1, 0, 0, 1, -1,
    ],
    agents_stat_start: [
      { type: EAgentType.RISK, capital: 300 },
      { type: EAgentType.NORMAL, capital: 400 },
      { type: EAgentType.STRATEGIC, capital: 300 },
    ],
    agents_stat_end: [
      { type: EAgentType.RISK, capital: 340 },
      { type: EAgentType.NORMAL, capital: 360 },
      { type: EAgentType.STRATEGIC, capital: 300 },
    ],
  },
  {
    avg_price: 98,
    max_price: 108,
    min_price: 88,
    start_price: 94,
    end_price: 100,
    prices: [
      95, 94, 93, 92, 91, 90, 92, 94, 96, 97, 98, 99, 100, 101, 102, 101, 100, 99, 98, 97, 96, 97, 98, 99, 100, 101,
      102, 103, 102, 101, 100, 99, 98, 97, 96, 95, 96, 97, 98, 99, 100, 101, 102, 101, 100, 99, 98, 97, 96, 100,
    ],
    news: [
      0, -1, -1, 0, 1, 0, 0, -1, 1, 0, 0, 1, -1, 0, 1, 0, 1, 0, -1, 0, 1, 0, -1, 0, 1, 0, 0, 1, -1, 0, 1, 0, 0, -1, 0,
      1, 0, -1, 0, 1, 0, 1, 0, -1, 0, 1, 0, 0, 1, -1,
    ],
    agents_stat_start: [
      { type: EAgentType.RISK, capital: 320 },
      { type: EAgentType.NORMAL, capital: 380 },
      { type: EAgentType.STRATEGIC, capital: 300 },
    ],
    agents_stat_end: [
      { type: EAgentType.RISK, capital: 300 },
      { type: EAgentType.NORMAL, capital: 400 },
      { type: EAgentType.STRATEGIC, capital: 300 },
    ],
  },
  {
    avg_price: 110,
    max_price: 125,
    min_price: 100,
    start_price: 105,
    end_price: 120,
    prices: [
      100, 102, 104, 106, 108, 110, 112, 115, 118, 120, 122, 124, 125, 123, 121, 119, 118, 117, 116, 115, 114, 115, 116,
      117, 118, 119, 120, 121, 122, 123, 124, 125, 124, 123, 122, 121, 120, 119, 118, 117, 116, 117, 118, 119, 120, 121,
      122, 123, 124, 120,
    ],
    news: [
      1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 0, 1, 0, -1, 0, 1, 0, 1, 0, -1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 0, -1, 0, 1, 0,
      -1, 0, 1, 0, 1, 0, -1, 0, 1, 0, 0, 1, -1,
    ],
    agents_stat_start: [
      { type: EAgentType.RISK, capital: 280 },
      { type: EAgentType.NORMAL, capital: 420 },
      { type: EAgentType.STRATEGIC, capital: 300 },
    ],
    agents_stat_end: [
      { type: EAgentType.RISK, capital: 260 },
      { type: EAgentType.NORMAL, capital: 440 },
      { type: EAgentType.STRATEGIC, capital: 300 },
    ],
  },

  ...Array.from({ length: 7 }, (_, i) => {
    const isDown = i % 2 === 1;

    const startPrice = 95 + i * 3;
    const endPrice = isDown ? startPrice - (6 + i) : startPrice + (8 + i);

    const prices = Array.from({ length: 50 }, (_, j) => {
      const progress = j / 49;
      const trend = startPrice + (endPrice - startPrice) * progress;
      const noise = Math.sin(j / 4) * 4;

      return Number((trend + noise).toFixed(2));
    });

    return {
      avg_price: Number((prices.reduce((sum, price) => sum + price, 0) / prices.length).toFixed(2)),
      max_price: Number(Math.max(...prices).toFixed(2)),
      min_price: Number(Math.min(...prices).toFixed(2)),
      start_price: startPrice,
      end_price: endPrice,
      prices,
      news: Array.from({ length: 50 }, (_, j) => {
        if (isDown && j % 4 === 0) {
          return -1;
        }

        if (!isDown && j % 4 === 0) {
          return 1;
        }

        return j % 3 === 0 ? 0 : j % 2 === 0 ? 1 : -1;
      }),
      agents_stat_start: [
        { type: EAgentType.RISK, capital: 300 - i * 10 },
        { type: EAgentType.NORMAL, capital: 400 + i * 10 },
        { type: EAgentType.STRATEGIC, capital: 300 },
      ],
      agents_stat_end: [
        { type: EAgentType.RISK, capital: isDown ? 280 - i * 10 : 320 - i * 10 },
        { type: EAgentType.NORMAL, capital: isDown ? 420 + i * 10 : 380 + i * 10 },
        { type: EAgentType.STRATEGIC, capital: 300 },
      ],
    };
  }),
];
