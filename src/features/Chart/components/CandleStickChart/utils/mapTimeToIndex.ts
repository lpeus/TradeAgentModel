import type { Time } from "lightweight-charts";

export const mapTimeToIndex = (time: Time, arr: unknown[]): number => {
  const length = Math.max(arr.length, 1);

  const index = Number(time) * length - 1;

  return Math.round(index);
};
