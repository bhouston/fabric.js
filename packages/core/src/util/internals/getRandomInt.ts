/**
 * Returns random number between 2 specified ones.
 * @param {number} min lower limit
 * @param {number} max upper limit
 * @return {number} random value (between min and max)
 * @requires Number.isInteger(min) && Number.isInteger(max) && min <= max && min >= -10000 && max <= 10000
 * @ensures range: result >= min && result <= max
 * @ensures whole: Number.isInteger(result)
 */
export const getRandomInt = (min: number, max: number): number =>
  Math.floor(Math.random() * (max - min + 1)) + min; // NOSONAR: drawing randomness.
