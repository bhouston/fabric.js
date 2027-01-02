import type { XY } from './Point';

/**
 * Types that need no classes. Modules with calculations import them from here
 */

/** An angle in degrees */
export type TDegree = number;
/** An angle in radians */
export type TRadian = number;

export type TAxis = 'x' | 'y';

export type TSize = {
  width: number;
  height: number;
};

export type SVGElementName = 'linearGradient' | 'radialGradient' | 'stop';

/**
 * A transform matrix.
 * Basically a matrix in the form
 * [ a c e ]
 * [ b d f ]
 * [ 0 0 1 ]
 * For more details, see {@link https://developer.mozilla.org/en-US/docs/Web/SVG/Attribute/transform#matrix}
 */
export type TMat2D = [
  a: number,
  b: number,
  c: number,
  d: number,
  e: number,
  f: number,
];

export type TOriginX = 'center' | 'left' | 'right' | number;
export type TOriginY = 'center' | 'top' | 'bottom' | number;

export type TRectBounds = [min: XY, max: XY];
