/**
 * Calculations of the shapes, without objects and contexts
 */

/**
 * One coordinate of the start of a line, from the center of its box
 */
export function lineStart(from: number, to: number, size: number): number {
  return (from <= to ? -0.5 : 0.5) * size;
}

/**
 * The corner radius that fits in a side of a rectangle
 */
export function cornerRadius(radius: number, side: number): number {
  return radius ? Math.min(radius, side / 2) : 0;
}

/**
 * The large arc flag of SVG for a clockwise arc of less than a full turn
 */
export function largeArcFlag(angle: number): number {
  return angle > 180 ? 1 : 0;
}

/**
 * The part of an image that fits in the element behind it
 */
export function visibleSize(size: number, available: number): number {
  return Math.min(size, available);
}

/**
 * The start of the visible part of an image
 */
export function visibleCrop(crop: number): number {
  return Math.max(crop, 0);
}

/**
 * The offset of an image on one axis for preserveAspectRatio with meet
 */
export function meetOffset(align: string, offset: number): number {
  return align === 'Min' ? -offset : align === 'Max' ? offset : 0;
}

/**
 * The hidden start of an image on one axis for preserveAspectRatio with slice
 */
export function sliceCrop(align: string, offset: number): number {
  return align === 'Mid' ? offset / 2 : align === 'Max' ? offset : 0;
}

/**
 * Whether an image shows only a part of its element
 */
export function isCropped(
  cropX: number,
  cropY: number,
  width: number,
  height: number,
  elementWidth: number,
  elementHeight: number,
): boolean {
  return !!cropX || !!cropY || width < elementWidth || height < elementHeight;
}

/**
 * The margin of an SVG filter in percent of the size, with room for the offset and blur of a shadow
 */
export function filterMargin(room: number): number {
  return room * 100 + 20;
}
