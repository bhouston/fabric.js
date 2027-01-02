import type { Point } from '../../Point';

/**
 * Cross product of two vectors in 2D
 * @param {Point} a
 * @param {Point} b
 * @returns {number} the magnitude of Z vector
 * @requires Number.isFinite(a.x) && Number.isFinite(a.y) && Number.isFinite(b.x) && Number.isFinite(b.y)
 * @ensures zero: implies(a.x === 0 && a.y === 0 && Math.abs(b.x) < 1e150 && Math.abs(b.y) < 1e150, result === 0)
 */
export const crossProduct = (a: Point, b: Point): number =>
  a.x * b.y - a.y * b.x;

/**
 * Dot product of two vectors in 2D
 * @param {Point} a
 * @param {Point} b
 * @returns {number}
 * @requires Number.isFinite(a.x) && Number.isFinite(a.y) && Number.isFinite(b.x) && Number.isFinite(b.y)
 * @ensures zero: implies(a.x === 0 && a.y === 0 && Math.abs(b.x) < 1e150 && Math.abs(b.y) < 1e150, result === 0)
 */
export const dotProduct = (a: Point, b: Point): number => a.x * b.x + a.y * b.y;

/**
 * Checks if the vector is between two others. It is considered
 * to be inside when the vector to be tested is between the
 * initial vector and the final vector (included) in a counterclockwise direction.
 * @param {Point} t vector to be tested
 * @param {Point} a initial vector
 * @param {Point} b final vector
 * @returns {boolean} true if the vector is among the others
 * @requires Number.isFinite(t.x) && Number.isFinite(t.y) && Number.isFinite(a.x) && Number.isFinite(a.y) && Number.isFinite(b.x) && Number.isFinite(b.y)
 * @ensures initial: t.x !== a.x || t.y !== a.y || result
 * @ensures final: t.x !== b.x || t.y !== b.y || result
 */
export const isBetweenVectors = (t: Point, a: Point, b: Point): boolean => {
  if ((t.x === a.x && t.y === a.y) || (t.x === b.x && t.y === b.y)) {
    return true;
  }
  const AxB = crossProduct(a, b);
  const AxT = crossProduct(a, t);
  const BxT = crossProduct(b, t);
  return AxB >= 0 ? AxT >= 0 && BxT <= 0 : !(AxT <= 0 && BxT >= 0);
};
