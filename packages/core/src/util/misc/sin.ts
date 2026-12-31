import type { TRadian } from '../../basicTypes';
import { halfPI } from '../../constants';

/**
 * Calculate the cos of an angle, avoiding returning floats for known results
 * This function is here just to avoid getting 0.999999999999999 when dealing
 * with numbers that are really 1 or 0.
 * @param {TRadian} angle the angle
 * @return {number} the sin value for angle.
 * @requires Number.isFinite(angle)
 * @ensures inRange: -1 <= result && result <= 1
 * @ensures quarterTurn: implies(angle === Math.PI / 2, result === 1)
 * @ensures halfTurn: implies(angle === Math.PI, result === 0)
 * @ensures noTurn: implies(angle === 0, result === 0)
 */
export const sin = (angle: TRadian): number => {
  if (angle === 0) {
    return 0;
  }
  const angleSlice = angle / halfPI;
  const value = Math.sign(angle);
  switch (angleSlice) {
    case 1:
      return value;
    case 2:
      return 0;
    case 3:
      return -value;
  }
  return Math.sin(angle);
};
