/**
 * Calculations of the progress of an animation
 */

import { halfPI } from '../../constants';
import type { TEasingFunction } from './types';

/**
 * The elapsed time, up to the duration of the animation
 */
export const boundElapsedTime = (elapsed: number, duration: number): number =>
  Math.min(elapsed, duration);

/**
 * The part of the duration that has passed. The duration must not be 0
 */
export const timeProgress = (elapsed: number, duration: number): number =>
  elapsed / duration;

/**
 * The part of the change of the value that has passed. The start and end values must differ
 */
export const changeProgress = (
  value: number,
  startValue: number,
  byValue: number,
): number => {
  const change = value - startValue;
  const part = change / byValue;
  return Math.abs(part);
};

/**
 * The delay before the text cursor fades out
 */
export const cursorFadeDelay = (delay: number): number => Math.max(delay, 100);

/**
 * An animation without an `abort` option never stops early
 */
export const defaultAbort = () => false;

/**
 * The easing of a color channel
 */
export const defaultColorEasing: TEasingFunction = (
  timeElapsed,
  startValue,
  byValue,
  duration,
) => {
  const x = timeProgress(timeElapsed, duration);
  const p = Math.cos(x * halfPI);
  const durationProgress = 1 - p;
  const change = byValue * durationProgress;
  return startValue + change;
};
