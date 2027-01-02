/**
 * Calculations of the crop, without images
 */

/**
 * The size of the visible part, inside the element and at least 1
 * @requires available >= 1 && !Number.isNaN(size)
 * @ensures range: result >= 1 && result <= available
 * @ensures kept: !(size >= 1 && size <= available) || result === size
 */
export const limitSize = (size: number, available: number): number => {
  const inside = size > available ? available : size;
  return inside < 1 ? 1 : inside;
};

/**
 * The start of the visible part, not before the start of the element
 * @requires !Number.isNaN(crop)
 * @ensures positive: result >= 0
 * @ensures kept: crop < 0 || result === crop
 */
export const limitCropStart = (crop: number): number => (crop < 0 ? 0 : crop);

/**
 * The start of the visible part after a move, so that the part stays inside the element
 * @numeric int
 * @requires size >= 0 && size <= elementSize && elementSize <= 1000000 && Math.abs(crop) <= 1000000
 * @ensures inside: result >= 0 && result + size <= elementSize
 * @ensures kept: !(crop >= 0 && crop + size <= elementSize) || result === crop
 */
export const limitCrop = (
  crop: number,
  size: number,
  elementSize: number,
): number => {
  const start = crop < 0 ? 0 : crop;
  return start + size > elementSize ? elementSize - size : start;
};

/**
 * An origin, seen from the other side when the image is flipped
 * @requires Number.isFinite(origin)
 * @ensures plain: flipped || result === origin
 * @ensures start: !(flipped && origin === 0) || result === 1
 * @ensures end: !(flipped && origin === 1) || result === 0
 */
export const flipNumericOrigin = (origin: number, flipped: boolean): number =>
  flipped ? 1 - origin : origin;

/**
 * The longer side of a control
 * @requires !Number.isNaN(xSize) && !Number.isNaN(ySize)
 * @ensures longest: result >= xSize && result >= ySize
 */
export const segmentLength = (xSize: number, ySize: number): number =>
  Math.max(xSize, ySize);

/**
 * The shorter side of a control
 * @requires !Number.isNaN(xSize) && !Number.isNaN(ySize)
 * @ensures shortest: result <= xSize && result <= ySize
 */
export const segmentThickness = (xSize: number, ySize: number): number =>
  Math.min(xSize, ySize);

/**
 * The name of the action of the controls that change the crop
 * @ensures name: result === 'crop'
 */
export const cropActionName = () => 'crop';

/**
 * The name of the action of the controls that resize and then scale
 * @ensures name: result === 'resizing'
 */
export const edgeActionName = () => 'resizing';
