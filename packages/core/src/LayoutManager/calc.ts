/**
 * Decisions of the layout, without objects
 */

/**
 * Whether a strategy calculates the layout again
 * @ensures needed: result === (type === 'initialization' || type === 'imperative' || strategyChanged)
 */
export const needsLayout = (type: string, strategyChanged: boolean): boolean =>
  type === 'initialization' || type === 'imperative' || strategyChanged;

/**
 * A given size, or the calculated size when none is given
 * @requires !Number.isNaN(given) && !Number.isNaN(calculated)
 * @ensures given: given === 0 || result === given
 * @ensures calculated: given !== 0 || result === calculated
 */
export const givenOrCalculated = (given: number, calculated: number): number =>
  given || calculated;
