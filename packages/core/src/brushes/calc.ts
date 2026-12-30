/**
 * Calculations of the brushes, without canvases
 */

/**
 * Whether a point is outside of the canvas
 * @requires !Number.isNaN(x) && !Number.isNaN(y) && width >= 0 && height >= 0
 * @ensures inside: result === !(x >= 0 && x <= width && y >= 0 && y <= height)
 */
export function isOutside(
  x: number,
  y: number,
  width: number,
  height: number,
): boolean {
  return x < 0 || x > width || y < 0 || y > height;
}

/**
 * The smallest width of a dot, at least 1 pixel
 * @requires !Number.isNaN(dotWidth) && !Number.isNaN(variance) && Number.isFinite(variance)
 * @ensures atLeast: result >= 1 && result >= dotWidth - variance
 */
export function smallestDot(dotWidth: number, variance: number): number {
  return Math.max(1, dotWidth - variance);
}

/**
 * The smallest diameter of a circle of the brush
 * @requires Number.isFinite(width)
 * @ensures positive: result >= 0
 * @ensures below: width < 20 || result <= width
 */
export function smallestCircle(width: number): number {
  return Math.max(0, width - 20);
}
