/**
 * Calculations with numbers for paths
 */

/**
 * The weight of the end point of a cubic curve
 * @requires t >= 0 && t <= 1
 * @ensures start: t !== 0 || result === 0
 * @ensures end: t !== 1 || result === 1
 */
export const CB1 = (t: number): number => Math.pow(t, 3);

/**
 * The weight of the second control point of a cubic curve
 * @requires t >= 0 && t <= 1
 * @ensures ends: (t !== 0 && t !== 1) || result === 0
 * @ensures positive: result >= 0
 */
export const CB2 = (t: number): number => {
  const a = 3 * (t * t);
  /** @assert a >= 0 && (t !== 0 || a === 0) */
  const b = 1 - t;
  /** @assert b >= 0 && (t !== 1 || b === 0) */
  return a * b;
};

/**
 * The weight of the first control point of a cubic curve
 * @requires t >= 0 && t <= 1
 * @ensures ends: (t !== 0 && t !== 1) || result === 0
 * @ensures positive: result >= 0
 */
export const CB3 = (t: number): number => {
  const a = 3 * t;
  /** @assert a >= 0 && (t !== 0 || a === 0) */
  const b = (1 - t) * (1 - t);
  /** @assert b >= 0 && (t !== 1 || b === 0) */
  return a * b;
};

/**
 * The weight of the start point of a cubic curve
 * @requires t >= 0 && t <= 1
 * @ensures start: t !== 0 || result === 1
 * @ensures end: t !== 1 || result === 0
 */
export const CB4 = (t: number): number => Math.pow(1 - t, 3);

/**
 * The weight of the end point of a quadratic curve
 * @requires t >= 0 && t <= 1
 * @ensures start: t !== 0 || result === 0
 * @ensures end: t !== 1 || result === 1
 */
export const QB1 = (t: number): number => t * t;

/**
 * The weight of the control point of a quadratic curve
 * @requires t >= 0 && t <= 1
 * @ensures ends: (t !== 0 && t !== 1) || result === 0
 * @ensures positive: result >= 0
 */
export const QB2 = (t: number): number => {
  const a = 2 * t;
  /** @assert a >= 0 && (t !== 0 || a === 0) */
  const b = 1 - t;
  /** @assert b >= 0 && (t !== 1 || b === 0) */
  return a * b;
};

/**
 * The weight of the start point of a quadratic curve
 * @requires t >= 0 && t <= 1
 * @ensures start: t !== 0 || result === 1
 * @ensures end: t !== 1 || result === 0
 */
export const QB3 = (t: number): number => (1 - t) * (1 - t);

/**
 * The length of a line
 * @requires Math.abs(x1) <= 1000000 && Math.abs(y1) <= 1000000 && Math.abs(x2) <= 1000000 && Math.abs(y2) <= 1000000
 * @ensures positive: result >= 0
 * @ensures same: x1 !== x2 || y1 !== y2 || result === 0
 */
export const calcLineLength = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
): number => {
  const dx = x2 - x1;
  /** @assert x1 !== x2 || dx === 0 */
  const dy = y2 - y1;
  /** @assert y1 !== y2 || dy === 0 */
  const sum = dx * dx + dy * dy;
  /** @assert dx !== 0 || dy !== 0 || sum === 0 */
  return Math.sqrt(sum);
};

/**
 * The control point on the other side of a point, for the shorthand commands S and T
 * @requires Math.abs(point) <= 1000000 && Math.abs(control) <= 1000000
 * @ensures same: point !== control || result === point
 */
export const reflect = (point: number, control: number): number =>
  2 * point - control;

/**
 * The number of bezier curves for a part of an ellipse, with at most a quarter turn each
 * @requires Math.abs(dtheta) <= 7
 * @ensures range: result >= 0 && result <= 5
 * @ensures whole: Number.isInteger(result)
 */
export const countArcSegments = (dtheta: number): number =>
  Math.ceil(Math.abs((dtheta / Math.PI) * 2));

/**
 * The angle of an arc with the direction of its sweep flag. The angle from the points is between 0 and a full turn
 * @requires dtheta >= 0 && dtheta <= 6.283185307179586 && (sweep === 0 || sweep === 1)
 * @ensures counterClockwise: sweep !== 0 || result <= 0
 * @ensures clockwise: sweep !== 1 || result === dtheta
 * @ensures range: Math.abs(result) <= 6.283185307179586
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
 * @requires !Number.isNaN(a) && !Number.isNaN(b)
 * @ensures order: (result === 1) === (a > b) && (result === -1) === (a < b) && (result === 0) === (a === b)
 */
export const directionFrom = (a: number, b: number): number =>
  a > b ? 1 : a === b ? 0 : -1;
