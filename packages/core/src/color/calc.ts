import type { TRGBAColorSource } from './typedefs';

/**
 * Calculations with color channels from 0 to 1
 */

/**
 * The hue in sixths of a turn. Red is 0, green 2 and blue 4. Grey colors have no hue and give 0
 * @requires maxValue >= minValue
 * @ensures grey: maxValue !== minValue || result === 0
 */
export const hueOf = (
  r: number,
  g: number,
  b: number,
  maxValue: number,
  minValue: number,
): number => {
  if (maxValue === minValue) {
    return 0;
  }
  const d = maxValue - minValue;
  /** @assert d > 0 */
  if (maxValue === r) {
    return (g - b) / d + (g < b ? 6 : 0);
  }
  return maxValue === g ? (b - r) / d + 2 : (r - g) / d + 4;
};

/**
 * The saturation in HSL
 * @requires maxValue >= minValue
 * @ensures grey: maxValue !== minValue || result === 0
 */
export const saturationOf = (maxValue: number, minValue: number): number => {
  if (maxValue === minValue) {
    return 0;
  }
  const d = maxValue - minValue;
  return (maxValue + minValue) / 2 > 0.5
    ? d / (2 - maxValue - minValue)
    : d / (maxValue + minValue);
};

/**
 * @param {number} p
 * @param {number} q
 * @param {number} t
 * @return {number}
 * @requires p >= 0 && p <= q && q <= 1 && t >= -1 && t <= 2
 * @ensures middle: !(t >= 0.2 && t < 0.5) || result === q
 * @ensures low: !(t >= 0.7 && t <= 1) || result === p
 */
export const hue2rgb = (p: number, q: number, t: number): number => {
  if (t < 0) {
    t += 1;
  }
  if (t > 1) {
    t -= 1;
  }
  if (t < 1 / 6) {
    return p + (q - p) * 6 * t;
  }
  if (t < 1 / 2) {
    return q;
  }
  if (t < 2 / 3) {
    return p + (q - p) * (2 / 3 - t) * 6;
  }
  return p;
};

/**
 * Adapted from {@link https://gist.github.com/mjackson/5311256 https://gist.github.com/mjackson}
 * @param {Number} r Red color value
 * @param {Number} g Green color value
 * @param {Number} b Blue color value
 * @param {Number} a Alpha color value pass through
 * @return {TRGBColorSource} Hsl color
 * @requires r >= 0 && r <= 255 && g >= 0 && g <= 255 && b >= 0 && b <= 255
 * @ensures alpha: Object.is(result[3], a)
 */
export const rgb2Hsl = (
  r: number,
  g: number,
  b: number,
  a: number,
): TRGBAColorSource => {
  r /= 255;
  g /= 255;
  b /= 255;
  const maxValue = Math.max(r, g, b);
  const minValue = Math.min(r, g, b);
  /** @assert maxValue >= minValue */
  const h = hueOf(r, g, b, maxValue, minValue) / 6;
  const s = saturationOf(maxValue, minValue);
  const l = (maxValue + minValue) / 2;

  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100), a];
};

/**
 * Calculate the grey average value for rgb and pass through alpha
 * @requires source.length === 4 && source[0] >= 0 && source[0] <= 255 && source[1] >= 0 && source[1] <= 255 && source[2] >= 0 && source[2] <= 255
 * @ensures alpha: source[3] === undefined || Object.is(result[3], source[3])
 */
export const greyAverage = (source: TRGBAColorSource): TRGBAColorSource => {
  const avg = Math.round(source[0] * 0.3 + source[1] * 0.59 + source[2] * 0.11);
  return [avg, avg, avg, source[3] === undefined ? 1 : source[3]];
};
