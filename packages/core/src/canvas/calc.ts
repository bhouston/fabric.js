/**
 * Calculations of the canvas, without objects and events
 */

/**
 * Whether a transform keeps the center of the object, from the settings and the state of the modifier key
 * @ensures toggled: result === (centered !== modifierKeyPressed)
 */
export function centersTransform(
  centered: boolean,
  modifierKeyPressed: boolean,
): boolean {
  return centered ? !modifierKeyPressed : modifierKeyPressed;
}

/**
 * Whether an action scales or resizes the object
 * @ensures known: result === (action === 'scale' || action === 'scaleX' || action === 'scaleY' || action === 'resizing')
 */
export function isScalingAction(action: string): boolean {
  return (
    action === 'scale' ||
    action === 'scaleX' ||
    action === 'scaleY' ||
    action === 'resizing'
  );
}

/**
 * The size of the canvas that finds the pixels around the pointer
 * @requires tolerance >= 0 && tolerance <= 10000 && retina >= 1 && retina <= 10
 * @ensures single: tolerance !== 0 || retina !== 1 || result === 1
 */
export function pixelFindSize(tolerance: number, retina: number): number {
  return Math.ceil((tolerance * 2 + 1) * retina);
}

/**
 * Whether the selection box has room for its border
 * @requires !Number.isNaN(width) && !Number.isNaN(height)
 * @ensures none: lineWidth !== 0 || !result
 * @ensures fits: !result || (width >= lineWidth && height >= lineWidth)
 */
export function selectionHasBorder(
  lineWidth: number,
  width: number,
  height: number,
): boolean {
  return !!lineWidth && width >= lineWidth && height >= lineWidth;
}
