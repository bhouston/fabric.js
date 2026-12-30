/**
 * Keeps a value in a range
 * @requires min <= max && !Number.isNaN(value)
 * @ensures inRange: min <= result && result <= max
 * @ensures unchanged: implies(min <= value && value <= max, result === value)
 */
export const capValue = (min: number, value: number, max: number): number =>
  Math.max(min, Math.min(value, max));
