import { OFFSET } from "../config";

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, max));

export const getSafeTooltipPosition = (
  x: number,
  y: number,
  container: HTMLElement,
  tooltipWidth: number,
  tooltipHeight: number,
) => {
  const maxX = container.clientWidth - tooltipWidth - OFFSET;
  const maxY = container.clientHeight - tooltipHeight - OFFSET;

  return {
    x: clamp(x + OFFSET, OFFSET, maxX),
    y: clamp(y + OFFSET, OFFSET, maxY),
  };
};
