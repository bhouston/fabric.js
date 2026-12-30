/**
 * Calculations of the progress of an animation
 */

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
 * @requires duration > 0 && duration < Infinity && elapsed >= 0 && elapsed <= duration
 * @ensures end: elapsed !== duration || result === 1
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
