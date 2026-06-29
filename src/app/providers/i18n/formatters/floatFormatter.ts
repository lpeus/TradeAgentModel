import type { InterpolationOptions } from "i18next";

interface IOptions extends InterpolationOptions {
  digits?: number;
}

export const floatFormatter = (value: number, _: unknown, options: IOptions) => {
  const { digits = 2 } = options;

  return value.toFixed(digits);
};
