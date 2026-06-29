import type { IMarketModelPoint } from "../../types";
import type { IMarketModelResponsePoint } from "../types";

export const mapMarketModelPointFromResponse = (
  point: IMarketModelResponsePoint,
  index: number,
): IMarketModelPoint => ({
  id: index,
  avgPrice: point.avg_price,
  maxPrice: point.max_price,
  minPrice: point.min_price,
  startPrice: point.start_price,
  endPrice: point.end_price,
  prices: point.prices,
  news: point.news,
  agentsStatStart: point.agents_stat_start,
  agentsStatEnd: point.agents_stat_end,
});
