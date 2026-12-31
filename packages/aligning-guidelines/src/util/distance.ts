/**
 * The distance of two coordinates
 * @requires Math.abs(a) <= 1000000 && Math.abs(b) <= 1000000
 * @ensures positive: result >= 0
 * @ensures same: a !== b || result === 0
 * @ensures different: a === b || result > 0
 */
export function getDistance(a: number, b: number): number {
  return Math.abs(a - b);
}
