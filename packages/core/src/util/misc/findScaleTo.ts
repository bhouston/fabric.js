import type { TSize } from '../../basicTypes';

/**
 * Finds the scale for the object source to fit inside the object destination,
 * keeping aspect ratio intact.
 * respect the total allowed area for the cache.
 * @param {TSize} source natural unscaled size of the object
 * @param {TSize} destination natural unscaled size of the object
 * @return {number} scale factor to apply to source to fit into destination
 * @requires 0.5 <= source.width && source.width <= 1e9 && 0.5 <= source.height && source.height <= 1e9
 * @requires 0 <= destination.width && destination.width <= 1e9 && 0 <= destination.height && destination.height <= 1e9
 * @ensures touches: result === destination.width / source.width || result === destination.height / source.height
 */
export const findScaleToFit = (source: TSize, destination: TSize): number =>
  Math.min(
    destination.width / source.width,
    destination.height / source.height,
  );

/**
 * Finds the scale for the object source to cover entirely the object destination,
 * keeping aspect ratio intact.
 * respect the total allowed area for the cache.
 * @param {TSize} source natural unscaled size of the object
 * @param {TSize} destination natural unscaled size of the object
 * @return {number} scale factor to apply to source to cover destination
 * @requires 0.5 <= source.width && source.width <= 1e9 && 0.5 <= source.height && source.height <= 1e9
 * @requires 0 <= destination.width && destination.width <= 1e9 && 0 <= destination.height && destination.height <= 1e9
 * @ensures touches: result === destination.width / source.width || result === destination.height / source.height
 */
export const findScaleToCover = (source: TSize, destination: TSize): number =>
  Math.max(
    destination.width / source.width,
    destination.height / source.height,
  );
