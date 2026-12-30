/**
 * Calculations with numbers for paths
 */

/**
 * The weight of the end point of a cubic curve
 */
export const CB1 = (t: number): number => Math.pow(t, 3);

/**
 * The weight of the second control point of a cubic curve
 */
export const CB2 = (t: number): number => {
  const a = 3 * (t * t);
  const b = 1 - t;
  return a * b;
};

/**
 * The weight of the first control point of a cubic curve
 */
export const CB3 = (t: number): number => {
  const a = 3 * t;
  const b = (1 - t) * (1 - t);
  return a * b;
};

/**
 * The weight of the start point of a cubic curve
 */
export const CB4 = (t: number): number => Math.pow(1 - t, 3);

/**
 * The weight of the end point of a quadratic curve
 */
export const QB1 = (t: number): number => t * t;

/**
 * The weight of the control point of a quadratic curve
 */
export const QB2 = (t: number): number => {
  const a = 2 * t;
  const b = 1 - t;
  return a * b;
};

/**
 * The weight of the start point of a quadratic curve
 */
export const QB3 = (t: number): number => (1 - t) * (1 - t);

/**
 * The length of a line
 */
export const calcLineLength = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
): number => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const sum = dx * dx + dy * dy;
  return Math.sqrt(sum);
};

/**
 * The control point on the other side of a point, for the shorthand commands S and T
 */
export const reflect = (point: number, control: number): number =>
  2 * point - control;

/**
 * The number of bezier curves for a part of an ellipse, with at most a quarter turn each
 */
export const countArcSegments = (dtheta: number): number =>
  Math.ceil(Math.abs((dtheta / Math.PI) * 2));

/**
 * The angle of an arc with the direction of its sweep flag. The angle from the points is between 0 and a full turn
 */
export const sweepAngle = (dtheta: number, sweep: number): number => {
  if (sweep === 0 && dtheta > 0) {
    return dtheta - 6.283185307179586;
  }
  if (sweep === 1 && dtheta < 0) {
    return dtheta + 6.283185307179586;
  }
  return dtheta;
};

/**
 * The direction of a coordinate from another one, seen from the end of a line
 */
export const directionFrom = (a: number, b: number): number =>
  a > b ? 1 : a === b ? 0 : -1;
