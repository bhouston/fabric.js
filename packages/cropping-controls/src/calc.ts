/**
 * Calculations of the crop, without images
 */

/**
 * The size of the visible part, inside the element and at least 1
 */
export const limitSize = (size: number, available: number): number => {
  const inside = size > available ? available : size;
  return inside < 1 ? 1 : inside;
};

/**
 * The start of the visible part, not before the start of the element
 */
export const limitCropStart = (crop: number): number => (crop < 0 ? 0 : crop);

/**
 * The start of the visible part after a move, so that the part stays inside the element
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
 */
export const flipNumericOrigin = (origin: number, flipped: boolean): number =>
  flipped ? 1 - origin : origin;

/**
 * The longer side of a control
 */
export const segmentLength = (xSize: number, ySize: number): number =>
  Math.max(xSize, ySize);

/**
 * The shorter side of a control
 */
export const segmentThickness = (xSize: number, ySize: number): number =>
  Math.min(xSize, ySize);

/**
 * The name of the action of the controls that change the crop
 */
export const cropActionName = () => 'crop';

/**
 * The name of the action of the controls that resize and then scale
 */
export const edgeActionName = () => 'resizing';
