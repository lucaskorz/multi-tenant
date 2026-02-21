export type PartialUndefined<T> = {
  [K in keyof T]?: T[K] | undefined;
};