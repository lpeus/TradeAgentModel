import type { Time } from "lightweight-charts";

export const mapIndexToTime = (index: number, arr: unknown[]) => ((index + 1) / Math.max(arr.length, 1)) as Time;
