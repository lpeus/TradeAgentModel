import type { IMarketModelPoint } from "@entities/MarketModel";

export interface ITooltip {
  x: number;
  y: number;
  point: IMarketModelPoint;
}
