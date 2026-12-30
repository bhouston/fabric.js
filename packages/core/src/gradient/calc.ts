/**
 * Calculations of the gradients for SVG
 */

/**
 * The offset of a color stop in a gradient with swapped ends
 */
export function reversedOffset(offset: number): number {
  return 1 - offset;
}

/**
 * The offset of a color stop when the gradient starts at a radius above 0. The shift is the part of the inner radius
 */
export function shiftedOffset(offset: number, shift: number): number {
  const rest = 1 - offset;
  const part = shift * rest;
  return offset + part;
}

/**
 * The part of a direction that a percentage coordinate is measured in
 */
export function referenceSize(
  prop: string,
  width: number,
  height: number,
): number {
  if (prop === 'x1' || prop === 'x2' || prop === 'r2') {
    return width;
  }
  return prop === 'y1' || prop === 'y2' ? height : 1;
}
