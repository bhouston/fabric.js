import type { TSize } from '../../typedefs';

/**
 * The smaller of the two scales, so that both sides fit
 * @requires sourceWidth > 0 && sourceHeight > 0 && width >= 0 && height >= 0
 * @requires Number.isFinite(sourceWidth) && Number.isFinite(sourceHeight) && Number.isFinite(width) && Number.isFinite(height)
 * @ensures fits: result <= width / sourceWidth && result <= height / sourceHeight
 * @ensures touches: result === width / sourceWidth || result === height / sourceHeight
 */
const fitScale = (
  sourceWidth: number,
  sourceHeight: number,
  width: number,
  height: number,
): number => Math.min(width / sourceWidth, height / sourceHeight);

/**
 * The larger of the two scales, so that both sides are covered
 * @requires sourceWidth > 0 && sourceHeight > 0 && width >= 0 && height >= 0
 * @requires Number.isFinite(sourceWidth) && Number.isFinite(sourceHeight) && Number.isFinite(width) && Number.isFinite(height)
 * @ensures covers: result >= width / sourceWidth && result >= height / sourceHeight
 * @ensures touches: result === width / sourceWidth || result === height / sourceHeight
 */
const coverScale = (
  sourceWidth: number,
  sourceHeight: number,
  width: number,
  height: number,
): number => Math.max(width / sourceWidth, height / sourceHeight);

/**
 * Finds the scale for the object source to fit inside the object destination,
 * keeping aspect ratio intact.
 * respect the total allowed area for the cache.
 * @param {TSize} source natural unscaled size of the object
 * @param {TSize} destination natural unscaled size of the object
 * @return {number} scale factor to apply to source to fit into destination
 */
export const findScaleToFit = (source: TSize, destination: TSize) =>
  fitScale(source.width, source.height, destination.width, destination.height);

/**
 * Finds the scale for the object source to cover entirely the object destination,
 * keeping aspect ratio intact.
 * respect the total allowed area for the cache.
 * @param {TSize} source natural unscaled size of the object
 * @param {TSize} destination natural unscaled size of the object
 * @return {number} scale factor to apply to source to cover destination
 */
export const findScaleToCover = (source: TSize, destination: TSize) =>
  coverScale(
    source.width,
    source.height,
    destination.width,
    destination.height,
  );
