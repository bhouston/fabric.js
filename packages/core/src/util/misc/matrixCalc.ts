/**
 * Calculations with matrices that need no points
 */

import type { TDegree, TMat2D, TRadian } from '../../typedefs';
import { degreesToRadians, radiansToDegrees } from './radiansDegreesConversion';

/**
 * @ensures identity: result === (mat[0] === 1 && mat[1] === 0 && mat[2] === 0 && mat[3] === 1 && mat[4] === 0 && mat[5] === 0)
 */
export const isIdentityMatrix = (mat: TMat2D): boolean =>
  mat[0] === 1 &&
  mat[1] === 0 &&
  mat[2] === 0 &&
  mat[3] === 1 &&
  mat[4] === 0 &&
  mat[5] === 0;

/**
 * Multiply matrix A by matrix B to nest transformations
 * @param  {TMat2D} a First transformMatrix
 * @param  {TMat2D} b Second transformMatrix
 * @param  {boolean} is2x2 flag to multiply matrices as 2x2 matrices
 * @return {TMat2D} The product of the two transform matrices
 * @requires Math.abs(a[0]) <= 1e6 && Math.abs(a[1]) <= 1e6 && Math.abs(a[2]) <= 1e6 && Math.abs(a[3]) <= 1e6 && Math.abs(a[4]) <= 1e6 && Math.abs(a[5]) <= 1e6
 * @requires Math.abs(b[0]) <= 1e6 && Math.abs(b[1]) <= 1e6 && Math.abs(b[2]) <= 1e6 && Math.abs(b[3]) <= 1e6 && Math.abs(b[4]) <= 1e6 && Math.abs(b[5]) <= 1e6
 * @ensures identityLeft: implies(!is2x2 && a[0] === 1 && a[1] === 0 && a[2] === 0 && a[3] === 1 && a[4] === 0 && a[5] === 0, result[0] === b[0] && result[1] === b[1] && result[2] === b[2] && result[3] === b[3] && result[4] === b[4] && result[5] === b[5])
 * @ensures identityRight: implies(!is2x2 && b[0] === 1 && b[1] === 0 && b[2] === 0 && b[3] === 1 && b[4] === 0 && b[5] === 0, result[0] === a[0] && result[1] === a[1] && result[2] === a[2] && result[3] === a[3] && result[4] === a[4] && result[5] === a[5])
 * @ensures noOffset: implies(is2x2 === true, result[4] === 0 && result[5] === 0)
 */
export const multiplyTransformMatrices = (
  a: TMat2D,
  b: TMat2D,
  is2x2?: boolean,
): TMat2D => [
  a[0] * b[0] + a[2] * b[1],
  a[1] * b[0] + a[3] * b[1],
  a[0] * b[2] + a[2] * b[3],
  a[1] * b[2] + a[3] * b[3],
  is2x2 ? 0 : a[0] * b[4] + a[2] * b[5] + a[4],
  is2x2 ? 0 : a[1] * b[4] + a[3] * b[5] + a[5],
];

/**
 * @requires Number.isFinite(mat[0]) && Number.isFinite(mat[1])
 * @ensures inRange: -4 < result && result < 4
 * @ensures sign: implies(mat[1] > 0, result >= 0) && implies(mat[1] < 0, result <= 0)
 */
export const calcPlaneRotation = (mat: TMat2D): TRadian =>
  Math.atan2(mat[1], mat[0]);

/**
 * Returns the uniform scale (zoom) magnitude of a 2D affine matrix,
 * computed as the length of the image of the unit X basis vector.
 * @requires Math.abs(mat[0]) <= 1e6 && Math.abs(mat[1]) <= 1e6
 * @ensures notNegative: result >= 0
 * @ensures noRotation: implies(mat[0] === 1 && mat[1] === 0, result === 1)
 * @ensures quarterTurn: implies(mat[0] === 0 && Math.abs(mat[1]) === 1, result === 1)
 */
export const calcPlaneZoom = (mat: TMat2D): number => {
  const sum = mat[0] * mat[0] + mat[1] * mat[1];
  /** @assert sum >= 0 */
  return Math.sqrt(sum);
};

/**
 * Returns the Y-axis scale magnitude of a 2D affine matrix,
 * computed as the length of the image of the unit Y basis vector.
 * We do not support non uniform zooming on the viewport but to make things work
 * we need to have a function that can return the value on Y axis.
 * Bug reports and features will be planned with zoom being just a number
 * that is the same for both axis
 * @requires Math.abs(mat[2]) <= 1e6 && Math.abs(mat[3]) <= 1e6
 * @ensures notNegative: result >= 0
 * @ensures noRotation: implies(mat[2] === 0 && Math.abs(mat[3]) === 1, result === 1)
 */
export const calcPlaneScaleY = (mat: TMat2D): number =>
  Math.sqrt(mat[2] * mat[2] + mat[3] * mat[3]);

/**
 * Generate a translation matrix
 *
 * A translation matrix in the form of
 * [ 1 0 x ]
 * [ 0 1 y ]
 * [ 0 0 1 ]
 *
 * See {@link https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/transform#translate} for more details
 *
 * @param {number} x translation on X axis
 * @param {number} [y] translation on Y axis
 * @returns {TMat2D} matrix
 * @ensures translation: result[0] === 1 && result[1] === 0 && result[2] === 0 && result[3] === 1 && Object.is(result[4], x) && Object.is(result[5], y)
 */
export const createTranslateMatrix = (x: number, y = 0): TMat2D => [
  1,
  0,
  0,
  1,
  x,
  y,
];

/**
 * Generate a scale matrix around the point (0,0)
 *
 * A matrix in the form of
 * [x 0 0]
 * [0 y 0]
 * [0 0 1]
 *
 * {@link https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/transform#scale}
 *
 * @param {number} x scale on X axis
 * @param {number} [y] scale on Y axis
 * @returns {TMat2D} matrix
 * @ensures scale: Object.is(result[0], x) && Object.is(result[3], y)
 * @ensures only: result[1] === 0 && result[2] === 0 && result[4] === 0 && result[5] === 0
 */
export const createScaleMatrix = (x: number, y: number = x): TMat2D => [
  x,
  0,
  0,
  y,
  0,
  0,
];

/**
 * @requires Number.isFinite(angle)
 * @ensures noSkew: implies(angle === 0, result === 0)
 * @ensures finite: Number.isFinite(result)
 */
export const angleToSkew = (angle: TDegree): number =>
  Math.tan(degreesToRadians(angle));

/**
 * @requires !Number.isNaN(value)
 * @ensures sign: implies(value >= 0, result >= 0) && implies(value <= 0, result <= 0)
 */
export const skewToAngle = (value: TRadian): number =>
  radiansToDegrees(Math.atan(value));

/**
 * Generate a skew matrix for the X axis
 *
 * A matrix in the form of
 * [1 x 0]
 * [0 1 0]
 * [0 0 1]
 *
 * {@link https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/transform#skewx}
 *
 * @param {TDegree} skewValue translation on X axis
 * @returns {TMat2D} matrix
 * @requires Number.isFinite(skewValue)
 * @ensures noSkew: implies(skewValue === 0, result[2] === 0)
 * @ensures only: result[0] === 1 && result[1] === 0 && result[3] === 1 && result[4] === 0 && result[5] === 0
 */
export const createSkewXMatrix = (skewValue: TDegree): TMat2D => [
  1,
  0,
  angleToSkew(skewValue),
  1,
  0,
  0,
];

/**
 * Generate a skew matrix for the Y axis
 *
 * A matrix in the form of
 * [1 0 0]
 * [y 1 0]
 * [0 0 1]
 *
 * {@link https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/transform#skewy}
 *
 * @param {TDegree} skewValue translation on Y axis
 * @returns {TMat2D} matrix
 * @requires Number.isFinite(skewValue)
 * @ensures noSkew: implies(skewValue === 0, result[1] === 0)
 * @ensures only: result[0] === 1 && result[2] === 0 && result[3] === 1 && result[4] === 0 && result[5] === 0
 */
export const createSkewYMatrix = (skewValue: TDegree): TMat2D => [
  1,
  angleToSkew(skewValue),
  0,
  1,
  0,
  0,
];
