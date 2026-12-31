import type { SVGElementName } from '../../basicTypes';

/**
 * Returns array of attributes for given svg that fabric parses
 * @param {SVGElementName} type Type of svg element (eg. 'circle')
 * @return {Array} string names of supported attributes
 * @ensures stop: type !== 'stop' || result.length === 7
 * @ensures linear: type !== 'linearGradient' || result.length === 10
 * @ensures radial: type !== 'radialGradient' || result.length === 12
 * @ensures other: type === 'linearGradient' || type === 'radialGradient' || type === 'stop' || result.length === 4
 */
export const getSvgAttributes = (type: SVGElementName): string[] => {
  const commonAttributes = ['instantiated_by_use', 'style', 'id', 'class'];
  switch (type) {
    case 'linearGradient':
      return [
        ...commonAttributes,
        'x1',
        'y1',
        'x2',
        'y2',
        'gradientUnits',
        'gradientTransform',
      ];
    case 'radialGradient':
      return [
        ...commonAttributes,
        'gradientUnits',
        'gradientTransform',
        'cx',
        'cy',
        'r',
        'fx',
        'fy',
        'fr',
      ];
    case 'stop':
      return [...commonAttributes, 'offset', 'stop-color', 'stop-opacity'];
  }
  return commonAttributes;
};
