/**
 * Keeps a value in a range
 * @requires min <= max
 * @ensures inRange: Number.isNaN(value) || (min <= result && result <= max)
 * @ensures notNumber: !Number.isNaN(value) || Number.isNaN(result)
 * @ensures unchanged: implies(min <= value && value <= max, result === value)
 */
export const capValue = (min: number, value: number, max: number): number =>
  Math.max(min, Math.min(value, max));
