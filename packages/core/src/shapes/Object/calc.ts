/**
 * Calculations of the objects, without contexts
 */

/**
 * The scale of an object, at least the smallest allowed scale in both directions
 */
export function constrainScale(value: number, minScale: number): number {
  if (Math.abs(value) < minScale) {
    return value < 0 ? -minScale : minScale;
  }
  return value === 0 ? 0.0001 : value;
}

/**
 * Whether the size of the cache canvas is allowed
 */
export function fitsCache(
  width: number,
  height: number,
  max: number,
  limit: number,
): boolean {
  return width <= max && height <= max && width * height <= limit;
}

/**
 * The size of one side of the cache canvas, with its smallest size
 */
export function atLeastSize(size: number, min: number): number {
  return size < min ? min : size;
}

/**
 * The position of the center of the object on its cache canvas. The drawing starts at a whole pixel
 */
export function cacheTranslation(canvasSize: number, halfSize: number): number {
  const space = canvasSize / 2 - halfSize;
  return Math.round(space) + halfSize;
}

/**
 * The next whole number of pixels for a size, with room for smooth edges
 */
export function cacheSize(size: number): number {
  return Math.ceil(size + 2);
}

/**
 * Whether an opacity shows a part of the background
 */
export const isTranslucentOpacity = (opacity?: number) =>
  typeof opacity === 'number' && opacity >= 0 && opacity < 1;
