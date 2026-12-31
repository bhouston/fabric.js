/**
 * Calculations of the control handlers, without objects and events
 */

import type { TOriginX, TOriginY } from '../basicTypes';
import { resolveOrigin } from '../util/misc/resolveOrigin';
import type { TSimpleParseCommandType } from '../util/path/typedefs';

/**
 * Whether scaling keeps the proportions, from the setting of the canvas and the state of its modifier key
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
 */
export function scaledAxis(x: number, y: number): string {
  return x !== 0 && y === 0 ? 'x' : x === 0 && y !== 0 ? 'y' : '';
}

/**
 * A coordinate without the padding of the object. A coordinate inside the padding stays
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
 */
export function resizedDimension(size: number, strokePadding: number): number {
  return Math.max(size - strokePadding, 1);
}

/**
 * The stroke width in the units of the size of the object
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
 */
export function skewOrigin(skewingDirection: number): number {
  return -skewingDirection * 0.5 + 0.5;
}

/**
 * Whether an object moves on an axis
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
 */
export function controlSize(ownSize: number, cornerSize: number): number {
  return ownSize || cornerSize;
}

/**
 * The position of a control on one axis, from the center of the object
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
 */
export function invertOrigin(origin: TOriginX | TOriginY) {
  return -resolveOrigin(origin) + 0.5;
}

/**
 * The index of the x coordinate of the end point in the previous command
 */
export const indexFromPrevCommand = (
  previousCommandType: TSimpleParseCommandType,
) => (previousCommandType === 'C' ? 5 : previousCommandType === 'Q' ? 3 : 1);
