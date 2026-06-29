export type PartialExcept<T, K extends keyof T> = T extends unknown ? Partial<Omit<T, K>> & Pick<T, K> : never;
