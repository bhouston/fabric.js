/**
 * Returns random number between 2 specified ones.
 * @param {number} min lower limit
 * @param {number} max upper limit
 * @return {number} random value (between min and max)
 */
export const getRandomInt = (min: number, max: number): number =>
  Math.floor(Math.random() * (max - min + 1)) + min; // NOSONAR: drawing randomness.
