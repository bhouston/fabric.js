/**
 * Calculations of the brushes, without canvases
 */

/**
 * Whether a point is outside of the canvas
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
 */
export function smallestDot(dotWidth: number, variance: number): number {
  return Math.max(1, dotWidth - variance);
}

/**
 * The smallest diameter of a circle of the brush
 */
export function smallestCircle(width: number): number {
  return Math.max(0, width - 20);
}
