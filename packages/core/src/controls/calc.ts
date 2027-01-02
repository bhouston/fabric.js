/**
 * Calculations of the control handlers, without objects and events
 */

import type { TOriginX, TOriginY } from '../basicTypes';
import { resolveOrigin } from '../util/misc/resolveOrigin';
import type { TSimpleParseCommandType } from '../util/path/typedefs';

/**
 * Whether scaling keeps the proportions, from the setting of the canvas and the state of its modifier key
 * @ensures toggled: result === (uniformScaling !== uniformIsToggled)
 */
export function isProportional(
  uniformScaling: boolean,
  uniformIsToggled: boolean,
): boolean {
  return (
    (uniformScaling && !uniformIsToggled) ||
    (!uniformScaling && uniformIsToggled)
  );
}

/**
 * Whether the locks forbid scaling
 * @ensures both: !(lockX && lockY) || result
 * @ensures free: !(!lockX && !lockY) || !result
 * @ensures onlyX: !(lockX && !lockY && by === 'y') || !result
 * @ensures onlyY: !(lockY && !lockX && by === 'x') || !result
 * @ensures axis: !(by === 'x' && lockX || by === 'y' && lockY) || result
 */
export function locksForbidScaling(
  lockX: boolean,
  lockY: boolean,
  by: string,
  scaleProportionally: boolean,
): boolean {
  if (lockX && lockY) {
    return true;
  }
  if (!by && (lockX || lockY) && scaleProportionally) {
    return true;
  }
  if (lockX && by === 'x') {
    return true;
  }
  return lockY && by === 'y';
}

/**
 * Whether an object without a size on a scaled axis forbids scaling
 * @ensures stroke: strokeWidth === 0 || !result
 * @ensures sized: !(width !== 0 && height !== 0) || !result
 * @ensures empty: !(width === 0 && height === 0 && strokeWidth === 0) || result
 * @ensures otherAxis: !(width === 0 && height !== 0) || result === (strokeWidth === 0 && by !== 'y')
 */
export function sizeForbidsScaling(
  width: number,
  height: number,
  strokeWidth: number,
  by: string,
): boolean {
  if (width === 0 && strokeWidth === 0 && by !== 'y') {
    return true;
  }
  return height === 0 && strokeWidth === 0 && by !== 'x';
}

/**
 * The axis that a control scales, or an empty string for a corner
 * @ensures x: result === 'x' === (x !== 0 && y === 0)
 * @ensures y: result === 'y' === (x === 0 && y !== 0)
 * @ensures known: result === 'x' || result === 'y' || result === ''
 */
export function scaledAxis(x: number, y: number): string {
  return x !== 0 && y === 0 ? 'x' : x === 0 && y !== 0 ? 'y' : '';
}

/**
 * A coordinate without the padding of the object. A coordinate inside the padding stays
 * @requires padding >= 0 && padding <= 1000000 && Math.abs(value) <= 1000000
 * @ensures inside: !(Math.abs(value) < padding) || result === value
 * @ensures positive: !(value >= padding) || result === value - padding
 */
export function withoutPadding(value: number, padding: number): number {
  let result = value;
  if (result >= padding) {
    result -= padding;
  }
  if (result <= -padding) {
    result += padding;
  }
  return result;
}

/**
 * Whether the pointer is on the side of the origin where the control resizes the object
 * @ensures center: originValue !== 0 || result
 * @ensures opposite: !(originValue !== 0 && localValue !== 0) || result === (originValue > 0 !== localValue > 0)
 * @requires !Number.isNaN(originValue) && !Number.isNaN(localValue)
 */
export function canResize(originValue: number, localValue: number): boolean {
  return (
    originValue === 0 ||
    (originValue > 0 && localValue < 0) ||
    (originValue < 0 && localValue > 0)
  );
}

/**
 * The new width or height of an object, without its stroke and at least 1
 * @requires Math.abs(size) <= 1000000 && Math.abs(strokePadding) <= 1000000
 * @ensures positive: result >= 1
 * @ensures small: size - strokePadding >= 1 || result === 1
 */
export function resizedDimension(size: number, strokePadding: number): number {
  return Math.max(size - strokePadding, 1);
}

/**
 * The stroke width in the units of the size of the object
 * @requires strokeWidth >= 0 && strokeWidth <= 1000000 && scale >= 0.0001 && scale <= 10000
 * @ensures plain: strokeUniform || result === strokeWidth
 */
export function strokePaddingOf(
  strokeWidth: number,
  strokeUniform: boolean,
  scale: number,
): number {
  return strokeWidth / (strokeUniform ? scale : 1);
}

/**
 * The angle, snapped to a multiple of snapAngle that is nearer than the threshold
 * @requires Math.abs(angle) <= 1000000 && snapAngle >= 0.001 && snapAngle <= 360 && snapThreshold > 0
 * @ensures near: result === angle || Math.abs(angle - result) < snapThreshold
 */
export function snapToAngle(
  angle: number,
  snapAngle: number,
  snapThreshold: number,
): number {
  const rightAngleLocked = Math.ceil(angle / snapAngle) * snapAngle;
  const leftAngleLocked = Math.floor(angle / snapAngle) * snapAngle;
  if (Math.abs(angle - leftAngleLocked) < snapThreshold) {
    return leftAngleLocked;
  }
  if (Math.abs(angle - rightAngleLocked) < snapThreshold) {
    return rightAngleLocked;
  }
  return angle;
}

/**
 * The direction of a skew: the side of the object with the pointer, seen from the dragged control
 * @requires !Number.isNaN(skew) && !Number.isNaN(localValue) && (skewingSide === 1 || skewingSide === -1 || skewingSide === 0)
 * @ensures range: result === 1 || result === -1 || result === 0
 * @ensures start: !(skew === 0 && localValue > 0) || result === skewingSide
 */
export function skewDirection(
  skew: number,
  localValue: number,
  skewingSide: number,
): number {
  return ((skew === 0 && localValue > 0) || skew > 0 ? 1 : -1) * skewingSide;
}

/**
 * The origin that stays in place while an object is skewed
 * @ensures left: skewingDirection !== 1 || result === 0
 * @ensures right: skewingDirection !== -1 || result === 1
 */
export function skewOrigin(skewingDirection: number): number {
  return -skewingDirection * 0.5 + 0.5;
}

/**
 * Whether an object moves on an axis
 * @ensures locked: !locked || !result
 * @ensures moved: locked || result === (position !== next)
 */
export function movesOnAxis(
  locked: boolean,
  position: number,
  next: number,
): boolean {
  return !locked && position !== next;
}

/**
 * The size of a control: its own size, or the size that the object gives to all controls
 * @requires Number.isFinite(ownSize) && Number.isFinite(cornerSize)
 * @ensures own: !(ownSize > 0) || result === ownSize
 * @ensures shared: ownSize !== 0 || result === cornerSize
 */
export function controlSize(ownSize: number, cornerSize: number): number {
  return ownSize || cornerSize;
}

/**
 * The position of a control on one axis, from the center of the object
 * @requires Math.abs(position) <= 1000 && Math.abs(dimension) <= 1000000 && Number.isFinite(offset)
 * @ensures center: !(position === 0 && offset === 0) || result === 0
 */
export function controlPosition(
  position: number,
  dimension: number,
  offset: number,
): number {
  return position * dimension + offset;
}

/**
 * The origin on the other side of the center
 * @requires typeof origin !== 'number' || Number.isFinite(origin)
 * @ensures names: !(origin === 'left' || origin === 'top') || result === 1
 * @ensures center: origin !== 'center' || result === 0.5
 * @ensures end: !(origin === 'right' || origin === 'bottom') || result === 0
 */
export function invertOrigin(origin: TOriginX | TOriginY) {
  return -resolveOrigin(origin) + 0.5;
}

/**
 * The index of the x coordinate of the end point in the previous command
 * @ensures curves: (previousCommandType !== 'C' || result === 5) && (previousCommandType !== 'Q' || result === 3)
 * @ensures others: previousCommandType === 'C' || previousCommandType === 'Q' || result === 1
 */
export const indexFromPrevCommand = (
  previousCommandType: TSimpleParseCommandType,
) => (previousCommandType === 'C' ? 5 : previousCommandType === 'Q' ? 3 : 1);
