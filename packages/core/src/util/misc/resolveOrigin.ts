import type { TOriginX, TOriginY } from '../../basicTypes';

const originOffset = {
  left: -0.5,
  top: -0.5,
  center: 0,
  bottom: 0.5,
  right: 0.5,
};
/**
 * Resolves origin value relative to center
 * @private
 * @param {TOriginX | TOriginY} originValue originX / originY
 * @returns number
 * @requires typeof originValue !== 'number' || Number.isFinite(originValue)
 * @ensures names: implies(originValue === 'left' || originValue === 'top', result === -0.5) && implies(originValue === 'center', result === 0) && implies(originValue === 'right' || originValue === 'bottom', result === 0.5)
 * @ensures inBox: implies(typeof originValue === 'number' && originValue >= 0 && originValue <= 1, -0.5 <= result && result <= 0.5)
 */
export const resolveOrigin = (
  originValue: TOriginX | TOriginY | number,
): number =>
  typeof originValue === 'string'
    ? originOffset[originValue]
    : originValue - 0.5;
