/**
 * Calculations with SVG attributes, without elements
 */

/**
 * The offset of the view box on one axis. The space is the size that the view box leaves free
 */
export const alignOffset = (mode: string, space: number): number =>
  mode === 'Min' ? 0 : mode === 'Mid' ? space / 2 : space;

/**
 * The value of the attribute paint-order that Fabric.js supports: the part that comes first
 */
export const firstPaint = (fillIndex: number, strokeIndex: number): string =>
  (fillIndex > -1 && strokeIndex > -1 && strokeIndex < fillIndex) ||
  (fillIndex === -1 && strokeIndex > -1)
    ? 'stroke'
    : 'fill';

/**
 * The value of textAlign for the attribute text-anchor
 */
export const alignOfAnchor = (value: string): string =>
  value === 'start' ? 'left' : value === 'end' ? 'right' : 'center';

/**
 * A length in pixels, for the unit of an SVG attribute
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
 */
export function stripSelectorPart(selector: string, part: string): string {
  let start = selector.indexOf(part);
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
