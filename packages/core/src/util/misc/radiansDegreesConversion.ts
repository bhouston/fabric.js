import type { TRadian, TDegree } from '../../basicTypes';
import { PiBy180 } from '../../constants';

/**
 * Transforms degrees to radians.
 * @param {TDegree} degrees value in degrees
 * @return {TRadian} value in radians
 * @requires Number.isFinite(degrees)
 * @ensures sign: implies(degrees >= 0, result >= 0) && implies(degrees <= 0, result <= 0)
 * @ensures halfTurn: implies(degrees === 180, result === Math.PI)
 * @ensures notLarger: Math.abs(result) <= Math.abs(degrees)
 */
export const degreesToRadians = (degrees: TDegree): TRadian =>
  degrees * PiBy180;

/**
 * Transforms radians to degrees.
 * @param {TRadian} radians value in radians
 * @return {TDegree} value in degrees
 * @requires !Number.isNaN(radians)
 * @ensures sign: implies(radians >= 0, result >= 0) && implies(radians <= 0, result <= 0)
 * @ensures halfTurn: implies(radians === Math.PI, result === 180)
 */
export const radiansToDegrees = (radians: TRadian): TDegree =>
  radians / PiBy180;
