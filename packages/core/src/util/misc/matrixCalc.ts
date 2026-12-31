/**
 * Calculations with matrices that need no points
 */

import type { TDegree, TMat2D, TRadian } from '../../basicTypes';
import { degreesToRadians, radiansToDegrees } from './radiansDegreesConversion';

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

export const calcPlaneRotation = (mat: TMat2D): TRadian =>
  Math.atan2(mat[1], mat[0]);

/**
 * Returns the uniform scale (zoom) magnitude of a 2D affine matrix,
 * computed as the length of the image of the unit X basis vector.
 */
export const calcPlaneZoom = (mat: TMat2D): number => {
  const sum = mat[0] * mat[0] + mat[1] * mat[1];
  return Math.sqrt(sum);
};

/**
 * Returns the Y-axis scale magnitude of a 2D affine matrix,
 * computed as the length of the image of the unit Y basis vector.
 * We do not support non uniform zooming on the viewport but to make things work
 * we need to have a function that can return the value on Y axis.
 * Bug reports and features will be planned with zoom being just a number
 * that is the same for both axis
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
 */
export const createScaleMatrix = (x: number, y: number = x): TMat2D => [
  x,
  0,
  0,
  y,
  0,
  0,
];

export const angleToSkew = (angle: TDegree): number =>
  Math.tan(degreesToRadians(angle));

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
 */
export const createSkewYMatrix = (skewValue: TDegree): TMat2D => [
  1,
  angleToSkew(skewValue),
  0,
  1,
  0,
  0,
];
