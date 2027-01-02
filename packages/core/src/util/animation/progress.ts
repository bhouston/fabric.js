/**
 * Calculations of the progress of an animation
 */

import { halfPI } from '../../constants';
import type { TEasingFunction } from './types';

/**
 * The elapsed time, up to the duration of the animation
 * @requires !Number.isNaN(elapsed) && !Number.isNaN(duration)
 * @ensures bounded: result <= duration && result <= elapsed
 * @ensures one: result === duration || result === elapsed
 */
export const boundElapsedTime = (elapsed: number, duration: number): number =>
  Math.min(elapsed, duration);

/**
 * The part of the duration that has passed. The duration must not be 0
 * @requires 0.5 <= duration && duration <= 1e9 && 0 <= elapsed && elapsed <= 1e10
 * @ensures start: elapsed !== 0 || result === 0
 * @ensures positive: result >= 0
 * @ensures bound: result <= 1e11
 */
export const timeProgress = (elapsed: number, duration: number): number =>
  elapsed / duration;

/**
 * The part of the change of the value that has passed. The start and end values must differ
 * @requires byValue !== 0 && Math.abs(byValue) <= 1000000 && Math.abs(value) <= 1000000 && Math.abs(startValue) <= 1000000
 * @ensures start: value !== startValue || result === 0
 */
export const changeProgress = (
  value: number,
  startValue: number,
  byValue: number,
): number => {
  const change = value - startValue;
  /** @assert value !== startValue || change === 0 */
  const part = change / byValue;
  /** @assert value !== startValue || part === 0 */
  return Math.abs(part);
};

/**
 * The delay before the text cursor fades out
 * @requires !Number.isNaN(delay)
 * @ensures atLeast: result >= 100 && result >= delay
 */
export const cursorFadeDelay = (delay: number): number => Math.max(delay, 100);

/**
 * An animation without an `abort` option never stops early
 * @ensures never: result === false
 */
export const defaultAbort = () => false;

/**
 * The easing of a color channel
 * @requires 0 <= timeElapsed && timeElapsed <= duration && 1 <= duration && duration <= 1e9
 * @requires Number.isFinite(startValue) && Number.isFinite(byValue)
 * @ensures start: timeElapsed !== 0 || result === startValue
 */
export const defaultColorEasing: TEasingFunction = (
  timeElapsed,
  startValue,
  byValue,
  duration,
) => {
  const x = timeProgress(timeElapsed, duration);
  /** @assert timeElapsed !== 0 || x === 0 */
  const p = Math.cos(x * halfPI);
  /** @assert timeElapsed !== 0 || p === 1 */
  const durationProgress = 1 - p;
  /** @assert timeElapsed !== 0 || durationProgress === 0 */
  const change = byValue * durationProgress;
  /** @assert timeElapsed !== 0 || change === 0 */
  return startValue + change;
};
