/**
 * Calculations of the progress of an animation
 */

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
