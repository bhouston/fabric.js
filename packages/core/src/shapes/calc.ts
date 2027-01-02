/**
 * Calculations of the shapes, without objects and contexts
 */

/**
 * One coordinate of the start of a line, from the center of its box
 * @requires size >= 0 && size <= 1000000 && !Number.isNaN(from) && !Number.isNaN(to)
 * @ensures forward: !(from <= to) || result === -0.5 * size
 * @ensures backward: from <= to || result === 0.5 * size
 */
export function lineStart(from: number, to: number, size: number): number {
  return (from <= to ? -0.5 : 0.5) * size;
}

/**
 * The corner radius that fits in a side of a rectangle
 * @requires radius >= 0 && side >= 0
 * @ensures fits: result <= side / 2
 * @ensures positive: result >= 0
 * @ensures kept: !(radius <= side / 2) || result === radius
 */
export function cornerRadius(radius: number, side: number): number {
  return radius ? Math.min(radius, side / 2) : 0;
}

/**
 * The large arc flag of SVG for a clockwise arc of less than a full turn
 * @requires angle > 0 && angle < 360
 * @ensures flag: result === 0 || result === 1
 * @ensures large: (result === 1) === (angle > 180)
 */
export function largeArcFlag(angle: number): number {
  return angle > 180 ? 1 : 0;
}

/**
 * The part of an image that fits in the element behind it
 * @requires size >= 0 && available >= 0
 * @ensures fits: result <= size && result <= available && result >= 0
 * @ensures one: result === size || result === available
 */
export function visibleSize(size: number, available: number): number {
  return Math.min(size, available);
}

/**
 * The start of the visible part of an image
 * @requires !Number.isNaN(crop)
 * @ensures positive: result >= 0
 * @ensures kept: !(crop >= 0) || result === crop
 */
export function visibleCrop(crop: number): number {
  return Math.max(crop, 0);
}

/**
 * The offset of an image on one axis for preserveAspectRatio with meet
 * @ensures min: align !== 'Min' || result === -offset
 * @ensures max: align !== 'Max' || result === offset
 * @ensures mid: align === 'Min' || align === 'Max' || result === 0
 * @requires !Number.isNaN(offset)
 */
export function meetOffset(align: string, offset: number): number {
  return align === 'Min' ? -offset : align === 'Max' ? offset : 0;
}

/**
 * The hidden start of an image on one axis for preserveAspectRatio with slice
 * @requires offset >= 0 && offset < Infinity
 * @ensures range: result >= 0 && result <= offset
 * @ensures mid: align !== 'Mid' || result === offset / 2
 * @ensures max: align !== 'Max' || result === offset
 */
export function sliceCrop(align: string, offset: number): number {
  return align === 'Mid' ? offset / 2 : align === 'Max' ? offset : 0;
}

/**
 * Whether an image shows only a part of its element
 * @ensures cropped: (cropX === 0 && cropY === 0) || result
 * @ensures smaller: !(width < elementWidth || height < elementHeight) || result
 * @ensures whole: cropX !== 0 || cropY !== 0 || width < elementWidth || height < elementHeight || !result
 * @requires !Number.isNaN(cropX) && !Number.isNaN(cropY)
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
 * @requires room >= 0 && room <= 1000000
 * @ensures extra: result >= 20
 * @ensures none: room !== 0 || result === 20
 */
export function filterMargin(room: number): number {
  return room * 100 + 20;
}
