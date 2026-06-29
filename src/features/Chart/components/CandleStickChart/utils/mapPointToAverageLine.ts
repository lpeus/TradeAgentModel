import type { IMarketModelPoint } from "@entities/MarketModel";
import type { LineData, Time } from "lightweight-charts";

export const mapPointToAverageLine = (point: IMarketModelPoint, index: number, arr: unknown[]): LineData<Time> => ({
  time: ((index + 1) / Math.max(arr.length, 1)) as Time,
  value: point.avgPrice,
});
