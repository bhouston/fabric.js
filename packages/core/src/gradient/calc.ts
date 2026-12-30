/**
 * Calculations of the gradients for SVG
 */

/**
 * The offset of a color stop in a gradient with swapped ends
 * @requires offset >= 0 && offset <= 1
 * @ensures range: result >= 0 && result <= 1
 * @ensures start: offset !== 0 || result === 1
 * @ensures end: offset !== 1 || result === 0
 */
export function reversedOffset(offset: number): number {
  return 1 - offset;
}

/**
 * The offset of a color stop when the gradient starts at a radius above 0. The shift is the part of the inner radius
 * @requires offset >= 0 && offset <= 1 && shift >= 0 && shift <= 1
 * @ensures end: offset !== 1 || result === 1
 * @ensures start: offset !== 0 || result === shift
 */
export function shiftedOffset(offset: number, shift: number): number {
  const rest = 1 - offset;
  /** @assert (offset !== 1 || rest === 0) && (offset !== 0 || rest === 1) */
  const part = shift * rest;
  /** @assert (offset !== 1 || part === 0) && (offset !== 0 || part === shift) */
  return offset + part;
}

/**
 * The part of a direction that a percentage coordinate is measured in
 * @ensures horizontal: !(prop === 'x1' || prop === 'x2' || prop === 'r2') || result === width
 * @ensures vertical: !(prop === 'y1' || prop === 'y2') || result === height
 * @requires width >= 0 && height >= 0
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
