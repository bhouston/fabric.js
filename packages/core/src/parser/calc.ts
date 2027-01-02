/**
 * Calculations with SVG attributes, without elements
 */

/**
 * The offset of the view box on one axis. The space is the size that the view box leaves free
 * @requires Number.isFinite(space)
 * @ensures min: mode !== 'Min' || result === 0
 * @ensures mid: mode !== 'Mid' || result === space / 2
 * @ensures max: mode !== 'Max' || result === space
 */
export const alignOffset = (mode: string, space: number): number =>
  mode === 'Min' ? 0 : mode === 'Mid' ? space / 2 : space;

/**
 * The value of the attribute paint-order that Fabric.js supports: the part that comes first
 * @ensures known: result === 'fill' || result === 'stroke'
 * @ensures missing: strokeIndex !== -1 || result === 'fill'
 * @ensures onlyStroke: !(fillIndex === -1 && strokeIndex > -1) || result === 'stroke'
 * @ensures both: !(fillIndex > -1 && strokeIndex > -1) || (result === 'stroke') === (strokeIndex < fillIndex)
 */
export const firstPaint = (fillIndex: number, strokeIndex: number): string =>
  (fillIndex > -1 && strokeIndex > -1 && strokeIndex < fillIndex) ||
  (fillIndex === -1 && strokeIndex > -1)
    ? 'stroke'
    : 'fill';

/**
 * The value of textAlign for the attribute text-anchor
 * @ensures start: value !== 'start' || result === 'left'
 * @ensures end: value !== 'end' || result === 'right'
 * @ensures other: value === 'start' || value === 'end' || result === 'center'
 */
export const alignOfAnchor = (value: string): string =>
  value === 'start' ? 'left' : value === 'end' ? 'right' : 'center';

/**
 * A length in pixels, for the unit of an SVG attribute
 * @requires Math.abs(value) <= 1000000 && dpi === 96
 * @ensures inch: unit !== 'in' || result === value * 96
 * @ensures pixels: unit !== 'px' || result === value
 * @ensures none: unit !== '' || result === value
 */
export const toPixels = (
  value: number,
  unit: string,
  dpi: number,
  fontSize: number,
): number => {
  switch (unit) {
    case 'mm':
      return (value * dpi) / 25.4;
    case 'cm':
      return (value * dpi) / 2.54;
    case 'in':
      return value * dpi;
    case 'pt':
      return (value * dpi) / 72;
    case 'pc':
      return ((value * dpi) / 72) * 12;
    case 'em':
      return value * fontSize;
    default:
      return value;
  }
};

/**
 * The selector without the name of a class or an id
 * @requires part.length > 0
 * @ensures shorter: result === selector || result.length === selector.length - part.length
 */
export function stripSelectorPart(selector: string, part: string): string {
  let start = selector.indexOf(part);
  /**
   * @invariant start === -1 || (start >= 0 && start + part.length <= selector.length)
   * @decreases start === -1 ? 0 : selector.length - start
   */
  while (start !== -1) {
    const end = start + part.length;
    const next = selector.charAt(end);
    if (!next || next === '.' || next === '#') {
      return selector.slice(0, start) + selector.slice(end);
    }
    start = selector.indexOf(part, start + 1);
  }
  return selector;
}
