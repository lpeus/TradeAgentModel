import type { IMarketModelPoint } from "@entities/MarketModel";
import type { CandlestickData, Time } from "lightweight-charts";
import { mapIndexToTime } from "./mapIndexToTime";

export const mapPointToCandle = (point: IMarketModelPoint, index: number, arr: unknown[]): CandlestickData<Time> => ({
  time: mapIndexToTime(index, arr),
  open: point.startPrice,
  high: point.maxPrice,
  low: point.minPrice,
  close: point.endPrice,
});
