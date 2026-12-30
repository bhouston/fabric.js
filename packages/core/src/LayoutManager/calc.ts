/**
 * Decisions of the layout, without objects
 */

/**
 * Whether a strategy calculates the layout again
 */
export const needsLayout = (type: string, strategyChanged: boolean): boolean =>
  type === 'initialization' || type === 'imperative' || strategyChanged;

/**
 * A given size, or the calculated size when none is given
 */
export const givenOrCalculated = (given: number, calculated: number): number =>
  given || calculated;
