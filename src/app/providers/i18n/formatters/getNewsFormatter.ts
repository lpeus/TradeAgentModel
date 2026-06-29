import type { TNewsValue } from "@entities/MarketModel";
import type { TFunction } from "i18next";

export const getNewsFormatter = (t: TFunction) => (value: TNewsValue) => {
  return t(`news.${value}`);
};
