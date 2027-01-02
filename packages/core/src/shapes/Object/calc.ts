/**
 * Calculations of the objects, without contexts
 */

/**
 * The scale of an object, at least the smallest allowed scale in both directions
 * @requires minScale >= 0 && minScale < Infinity && !Number.isNaN(value)
 * @ensures limit: Math.abs(result) >= minScale
 * @ensures nonZero: result !== 0
 * @ensures kept: value === 0 || Math.abs(value) < minScale || result === value
 * @ensures negative: !(value < 0) || result < 0
 */
export function constrainScale(value: number, minScale: number): number {
  if (Math.abs(value) < minScale) {
    return value < 0 ? -minScale : minScale;
  }
  return value === 0 ? 0.0001 : value;
}

/**
 * Whether the size of the cache canvas is allowed
 * @requires width >= 0 && width <= 1000000 && height >= 0 && height <= 1000000
 * @ensures sides: !result || (width <= max && height <= max)
 * @ensures area: !result || width * height <= limit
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
 * @requires !Number.isNaN(size) && !Number.isNaN(min)
 * @ensures atLeast: result >= min
 * @ensures kept: size < min || result === size
 */
export function atLeastSize(size: number, min: number): number {
  return size < min ? min : size;
}

/**
 * The position of the center of the object on its cache canvas. The drawing starts at a whole pixel
 * @requires canvasSize >= 1 && canvasSize <= 100000 && halfSize >= 0 && halfSize <= 100000
 * @ensures middle: canvasSize / 2 !== halfSize || result === halfSize
 */
export function cacheTranslation(canvasSize: number, halfSize: number): number {
  const space = canvasSize / 2 - halfSize;
  /** @assert canvasSize / 2 !== halfSize || space === 0 */
  return Math.round(space) + halfSize;
}

/**
 * The next whole number of pixels for a size, with room for smooth edges
 * @requires size >= 0 && size <= 1000000
 * @ensures whole: Number.isInteger(result)
 * @ensures room: result >= size + 2
 */
export function cacheSize(size: number): number {
  return Math.ceil(size + 2);
}

/**
 * Whether an opacity shows a part of the background
 * @ensures range: opacity === undefined ? !result : result === (opacity >= 0 && opacity < 1)
 */
export const isTranslucentOpacity = (opacity?: number) =>
  typeof opacity === 'number' && opacity >= 0 && opacity < 1;
