/**
 * Keeps a value in a range
 */
export const capValue = (min: number, value: number, max: number): number =>
  Math.max(min, Math.min(value, max));
