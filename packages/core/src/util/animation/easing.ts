/**
 * Easing functions
 * @see {@link http://gizma.com/easing/ Easing Equations by Robert Penner}
 */

import { twoMathPi, halfPI } from '../../constants';
import type { TEasingFunction } from './types';

/**
 * The shift of the wave, for a wave that is as high as the change
 */
const elasticShift = (c: number, p: number): number => {
  if (c < Math.abs(c)) {
    return p / 4;
  }
  //handle the 0/0 case:
  if (c === 0) {
    return (p / twoMathPi) * Math.asin(1);
  }
  return (p / twoMathPi) * Math.asin(c / c);
};

const elastic = (
  a: number,
  s: number,
  p: number,
  t: number,
  d: number,
): number =>
  a * Math.pow(2, 10 * (t - 1)) * Math.sin((((t - 1) * d - s) * twoMathPi) / p);

/**
 * Default sinusoidal easing
 * @requires 0 <= t && t <= d && 1 <= d && d <= 1e9
 * @requires Number.isFinite(b) && Number.isFinite(c)
 * @ensures start: t !== 0 || result === b
 */
export const defaultEasing: TEasingFunction = (t, b, c, d) => {
  const x = t / d;
  /** @assert t !== 0 || x === 0 */
  const p = Math.cos(x * halfPI);
  /** @assert t !== 0 || p === 1 */
  const q = -c * p + c;
  /** @assert t !== 0 || q === 0 */
  return q + b;
};

/**
 * Cubic easing in
 * @requires 0 <= t && t <= d && 1 <= d && d <= 1e9
 * @requires Number.isFinite(b) && Number.isFinite(c)
 * @ensures start: t !== 0 || result === b
 */
export const easeInCubic: TEasingFunction = (t, b, c, d) => {
  const x = t / d;
  /** @assert t !== 0 || x === 0 */
  const p = Math.pow(x, 3);
  /** @assert t !== 0 || p === 0 */
  const q = c * p;
  /** @assert t !== 0 || q === 0 */
  return q + b;
};

/**
 * Cubic easing out
 * @requires 0 <= t && t <= d && 1 <= d && d <= 1e9
 * @requires Number.isFinite(b) && Number.isFinite(c)
 * @ensures end: t !== d || result === b + c
 */
export const easeOutCubic: TEasingFunction = (t, b, c, d) => {
  const x = t / d - 1;
  /** @assert t !== d || x === 0 */
  const p = Math.pow(x, 3) + 1;
  /** @assert t !== d || p === 1 */
  return c * p + b;
};

/**
 * Cubic easing in and out
 * @requires 0 <= t && t <= d && 1 <= d && d <= 1e9
 * @requires Number.isFinite(b) && Number.isFinite(c)
 * @ensures start: t !== 0 || result === b
 */
export const easeInOutCubic: TEasingFunction = (t, b, c, d) => {
  const x = t / (d / 2);
  /** @assert t !== 0 || x === 0 */
  if (x < 1) {
    const p = Math.pow(x, 3);
    /** @assert t !== 0 || p === 0 */
    const q = (c / 2) * p;
    /** @assert t !== 0 || q === 0 */
    return q + b;
  }
  /** @assert t !== 0 */
  return (c / 2) * (Math.pow(x - 2, 3) + 2) + b;
};

/**
 * Quartic easing in
 * @requires 0 <= t && t <= d && 1 <= d && d <= 1e9
 * @requires Number.isFinite(b) && Number.isFinite(c)
 * @ensures start: t !== 0 || result === b
 */
export const easeInQuart: TEasingFunction = (t, b, c, d) => {
  const x = t / d;
  /** @assert t !== 0 || x === 0 */
  const p = c * x;
  /** @assert t !== 0 || p === 0 */
  const q = p * Math.pow(x, 3);
  /** @assert t !== 0 || q === 0 */
  return q + b;
};

/**
 * Quartic easing out
 * @requires 0 <= t && t <= d && 1 <= d && d <= 1e9
 * @requires Number.isFinite(b) && Number.isFinite(c)
 * @ensures end: t !== d || result === b + c
 */
export const easeOutQuart: TEasingFunction = (t, b, c, d) => {
  const x = t / d - 1;
  /** @assert t !== d || x === 0 */
  const p = x * Math.pow(x, 3) - 1;
  /** @assert t !== d || p === -1 */
  return -c * p + b;
};

/**
 * Quartic easing in and out
 * @requires 0 <= t && t <= d && 1 <= d && d <= 1e9
 * @requires Number.isFinite(b) && Number.isFinite(c)
 * @ensures start: t !== 0 || result === b
 */
export const easeInOutQuart: TEasingFunction = (t, b, c, d) => {
  const x = t / (d / 2);
  /** @assert t !== 0 || x === 0 */
  if (x < 1) {
    const p = Math.pow(x, 4);
    /** @assert t !== 0 || p === 0 */
    const q = (c / 2) * p;
    /** @assert t !== 0 || q === 0 */
    return q + b;
  }
  /** @assert t !== 0 */
  const y = x - 2;
  return (-c / 2) * (y * Math.pow(y, 3) - 2) + b;
};

/**
 * Quintic easing in
 * @requires 0 <= t && t <= d && 1 <= d && d <= 1e9
 * @requires Number.isFinite(b) && Number.isFinite(c)
 * @ensures start: t !== 0 || result === b
 */
export const easeInQuint: TEasingFunction = (t, b, c, d) => {
  const x = t / d;
  /** @assert t !== 0 || x === 0 */
  const p = Math.pow(x, 5);
  /** @assert t !== 0 || p === 0 */
  const q = c * p;
  /** @assert t !== 0 || q === 0 */
  return q + b;
};

/**
 * Quintic easing out
 * @requires 0 <= t && t <= d && 1 <= d && d <= 1e9
 * @requires Number.isFinite(b) && Number.isFinite(c)
 * @ensures end: t !== d || result === b + c
 */
export const easeOutQuint: TEasingFunction = (t, b, c, d) => {
  const x = t / d - 1;
  /** @assert t !== d || x === 0 */
  const p = Math.pow(x, 5) + 1;
  /** @assert t !== d || p === 1 */
  return c * p + b;
};

/**
 * Quintic easing in and out
 * @requires 0 <= t && t <= d && 1 <= d && d <= 1e9
 * @requires Number.isFinite(b) && Number.isFinite(c)
 * @ensures start: t !== 0 || result === b
 */
export const easeInOutQuint: TEasingFunction = (t, b, c, d) => {
  const x = t / (d / 2);
  /** @assert t !== 0 || x === 0 */
  if (x < 1) {
    const p = Math.pow(x, 5);
    /** @assert t !== 0 || p === 0 */
    const q = (c / 2) * p;
    /** @assert t !== 0 || q === 0 */
    return q + b;
  }
  /** @assert t !== 0 */
  return (c / 2) * (Math.pow(x - 2, 5) + 2) + b;
};

/**
 * Sinusoidal easing in
 * @requires 0 <= t && t <= d && 1 <= d && d <= 1e9
 * @requires Number.isFinite(b) && Number.isFinite(c)
 * @ensures start: t !== 0 || result === b
 */
export const easeInSine: TEasingFunction = (t, b, c, d) => {
  const x = t / d;
  /** @assert t !== 0 || x === 0 */
  const p = Math.cos(x * halfPI);
  /** @assert t !== 0 || p === 1 */
  const q = -c * p + c;
  /** @assert t !== 0 || q === 0 */
  return q + b;
};

/**
 * Sinusoidal easing out
 * @requires 0 <= t && t <= d && 1 <= d && d <= 1e9
 * @requires Number.isFinite(b) && Number.isFinite(c)
 * @ensures start: t !== 0 || result === b
 */
export const easeOutSine: TEasingFunction = (t, b, c, d) => {
  const x = t / d;
  /** @assert t !== 0 || x === 0 */
  const p = Math.sin(x * halfPI);
  /** @assert t !== 0 || p === 0 */
  const q = c * p;
  /** @assert t !== 0 || q === 0 */
  return q + b;
};

/**
 * Sinusoidal easing in and out
 * @requires 0 <= t && t <= d && 1 <= d && d <= 1e9
 * @requires Number.isFinite(b) && Number.isFinite(c)
 * @ensures start: t !== 0 || result === b
 */
export const easeInOutSine: TEasingFunction = (t, b, c, d) => {
  const x = (Math.PI * t) / d;
  /** @assert t !== 0 || x === 0 */
  const p = Math.cos(x) - 1;
  /** @assert t !== 0 || p === 0 */
  const q = (-c / 2) * p;
  /** @assert t !== 0 || q === 0 */
  return q + b;
};

/**
 * Exponential easing in
 * @requires 0 <= t && t <= d && 1 <= d && d <= 1e9
 * @requires Number.isFinite(b) && Number.isFinite(c)
 * @ensures start: t !== 0 || result === b
 */
export const easeInExpo: TEasingFunction = (t, b, c, d) =>
  t === 0 ? b : c * Math.pow(2, 10 * (t / d - 1)) + b;

/**
 * Exponential easing out
 * @requires 0 <= t && t <= d && 1 <= d && d <= 1e9
 * @requires Number.isFinite(b) && Number.isFinite(c)
 * @ensures end: t !== d || result === b + c
 */
export const easeOutExpo: TEasingFunction = (t, b, c, d) =>
  t === d ? b + c : c * -(Math.pow(2, (-10 * t) / d) + 1) + b;

/**
 * Exponential easing in and out
 * @requires 0 <= t && t <= d && 0 < d && Number.isFinite(d)
 * @requires Number.isFinite(b) && Number.isFinite(c)
 * @ensures start: t !== 0 || result === b
 * @ensures end: t !== d || result === b + c
 */
export const easeInOutExpo: TEasingFunction = (t, b, c, d) => {
  if (t === 0) {
    return b;
  }
  if (t === d) {
    return b + c;
  }
  t /= d / 2;
  if (t < 1) {
    return (c / 2) * Math.pow(2, 10 * (t - 1)) + b;
  }
  return (c / 2) * -(Math.pow(2, -10 * (t - 1)) + 2) + b;
};

/**
 * Circular easing in
 * @requires 0 <= t && t <= d && 1 <= d && d <= 1e9
 * @requires Number.isFinite(b) && Number.isFinite(c)
 * @ensures start: t !== 0 || result === b
 */
export const easeInCirc: TEasingFunction = (t, b, c, d) => {
  const x = t / d;
  /** @assert t !== 0 || x === 0 */
  const p = Math.sqrt(1 - x * x) - 1;
  /** @assert t !== 0 || p === 0 */
  const q = -c * p;
  /** @assert t !== 0 || q === 0 */
  return q + b;
};

/**
 * Circular easing out
 * @requires 0 <= t && t <= d && 1 <= d && d <= 1e9
 * @requires Number.isFinite(b) && Number.isFinite(c)
 * @ensures end: t !== d || result === b + c
 */
export const easeOutCirc: TEasingFunction = (t, b, c, d) => {
  const x = t / d - 1;
  /** @assert t !== d || x === 0 */
  const p = Math.sqrt(1 - x * x);
  /** @assert t !== d || p === 1 */
  return c * p + b;
};

/**
 * Circular easing in and out
 * @requires 0 <= t && t <= d && 1 <= d && d <= 1e9
 * @requires Number.isFinite(b) && Number.isFinite(c)
 * @ensures start: t !== 0 || result === b
 */
export const easeInOutCirc: TEasingFunction = (t, b, c, d) => {
  const x = t / (d / 2);
  /** @assert t !== 0 || x === 0 */
  if (x < 1) {
    const p = Math.sqrt(1 - Math.pow(x, 2)) - 1;
    /** @assert t !== 0 || p === 0 */
    const q = (-c / 2) * p;
    /** @assert t !== 0 || q === 0 */
    return q + b;
  }
  /** @assert t !== 0 */
  const y = x - 2;
  return (c / 2) * (Math.sqrt(1 - y * y) + 1) + b;
};

/**
 * Elastic easing in
 * @requires 0 <= t && t <= d && 0 < d && Number.isFinite(d)
 * @requires Number.isFinite(b) && Number.isFinite(c)
 * @ensures start: t !== 0 || result === b
 * @ensures end: t !== d || result === b + c
 */
export const easeInElastic: TEasingFunction = (t, b, c, d) => {
  if (t === 0) {
    return b;
  }
  t /= d;
  if (t === 1) {
    return b + c;
  }
  const p = d * 0.3;
  const s = elasticShift(c, p);
  return -elastic(c, s, p, t, d) + b;
};

/**
 * Elastic easing out
 * @requires 0 <= t && t <= d && 0 < d && Number.isFinite(d)
 * @requires Number.isFinite(b) && Number.isFinite(c)
 * @ensures start: t !== 0 || result === b
 * @ensures end: t !== d || result === b + c
 */
export const easeOutElastic: TEasingFunction = (t, b, c, d) => {
  if (t === 0) {
    return b;
  }
  t /= d;
  if (t === 1) {
    return b + c;
  }
  const p = d * 0.3;
  const s = elasticShift(c, p);
  return (
    c * Math.pow(2, -10 * t) * Math.sin(((t * d - s) * twoMathPi) / p) + c + b
  );
};

/**
 * Elastic easing in and out
 * @requires 0 <= t && t <= d && 0 < d && Number.isFinite(d)
 * @requires Number.isFinite(b) && Number.isFinite(c)
 * @ensures start: t !== 0 || result === b
 * @ensures end: t !== d || result === b + c
 */
export const easeInOutElastic: TEasingFunction = (t, b, c, d) => {
  if (t === 0) {
    return b;
  }
  t /= d / 2;
  if (t === 2) {
    return b + c;
  }
  const p = d * (0.3 * 1.5);
  const s = elasticShift(c, p);
  if (t < 1) {
    return -0.5 * elastic(c, s, p, t, d) + b;
  }
  t -= 1;
  return (
    c * Math.pow(2, -10 * t) * Math.sin(((t * d - s) * twoMathPi) / p) * 0.5 +
    c +
    b
  );
};

/**
 * Backwards easing in
 * @requires 0 <= t && t <= d && 1 <= d && d <= 1e9
 * @requires Number.isFinite(b) && Number.isFinite(c)
 * @requires Number.isFinite(s) && Math.abs(s) <= 1e6
 * @ensures start: t !== 0 || result === b
 */
export const easeInBack: TEasingFunction = (t, b, c, d, s = 1.70158) => {
  const x = t / d;
  /** @assert t !== 0 || x === 0 */
  const p = c * x * x;
  /** @assert t !== 0 || p === 0 */
  const q = p * ((s + 1) * x - s);
  /** @assert t !== 0 || q === 0 */
  return q + b;
};

/**
 * Backwards easing out
 * @requires 0 <= t && t <= d && 1 <= d && d <= 1e9
 * @requires Number.isFinite(b) && Number.isFinite(c)
 * @requires Number.isFinite(s) && Math.abs(s) <= 1e6
 * @ensures end: t !== d || result === b + c
 */
export const easeOutBack: TEasingFunction = (t, b, c, d, s = 1.70158) => {
  const x = t / d - 1;
  /** @assert t !== d || x === 0 */
  const p = x * x * ((s + 1) * x + s) + 1;
  /** @assert t !== d || p === 1 */
  return c * p + b;
};

/**
 * Backwards easing in and out
 * @requires 0 <= t && t <= d && 1 <= d && d <= 1e9
 * @requires Number.isFinite(b) && Number.isFinite(c)
 * @requires Number.isFinite(s) && Math.abs(s) <= 1e6
 * @ensures start: t !== 0 || result === b
 */
export const easeInOutBack: TEasingFunction = (t, b, c, d, s = 1.70158) => {
  const x = t / (d / 2);
  /** @assert t !== 0 || x === 0 */
  s *= 1.525;
  if (x < 1) {
    const p = x * x * ((s + 1) * x - s);
    /** @assert t !== 0 || p === 0 */
    const q = (c / 2) * p;
    /** @assert t !== 0 || q === 0 */
    return q + b;
  }
  /** @assert t !== 0 */
  const y = x - 2;
  return (c / 2) * (y * y * ((s + 1) * y + s) + 2) + b;
};

/**
 * Bouncing easing out
 * @requires 0 <= t && t <= d && 1 <= d && d <= 1e9
 * @requires Number.isFinite(b) && Number.isFinite(c)
 * @ensures start: t !== 0 || result === b
 */
export const easeOutBounce: TEasingFunction = (t, b, c, d) => {
  const x = t / d;
  /** @assert t !== 0 || x === 0 */
  if (x < 1 / 2.75) {
    const p = 7.5625 * x * x;
    /** @assert t !== 0 || p === 0 */
    const q = c * p;
    /** @assert t !== 0 || q === 0 */
    return q + b;
  } else if (x < 2 / 2.75) {
    /** @assert t !== 0 */
    const y = x - 1.5 / 2.75;
    return c * (7.5625 * y * y + 0.75) + b;
  } else if (x < 2.5 / 2.75) {
    /** @assert t !== 0 */
    const y = x - 2.25 / 2.75;
    return c * (7.5625 * y * y + 0.9375) + b;
  } else {
    /** @assert t !== 0 */
    const y = x - 2.625 / 2.75;
    return c * (7.5625 * y * y + 0.984375) + b;
  }
};

/**
 * Bouncing easing in
 * @requires 0 <= t && t <= d && 1 <= d && d <= 1e9
 * @requires Number.isFinite(b) && Number.isFinite(c)
 * @ensures start: t !== 0 || result === b
 */
export const easeInBounce: TEasingFunction = (t, b, c, d) =>
  c - easeOutBounce(d - t, 0, c, d) + b;

/**
 * Bouncing easing in and out
 * @requires 0 <= t && t <= d && 1 <= d && d <= 1e9
 * @requires Number.isFinite(b) && Number.isFinite(c)
 * @ensures start: t !== 0 || result === b
 */
export const easeInOutBounce: TEasingFunction = (t, b, c, d) =>
  t < d / 2
    ? easeInBounce(t * 2, 0, c, d) * 0.5 + b
    : easeOutBounce(t * 2 - d, 0, c, d) * 0.5 + c * 0.5 + b;

/**
 * Quadratic easing in
 * @requires 0 <= t && t <= d && 1 <= d && d <= 1e9
 * @requires Number.isFinite(b) && Number.isFinite(c)
 * @ensures start: t !== 0 || result === b
 */
export const easeInQuad: TEasingFunction = (t, b, c, d) => {
  const x = t / d;
  /** @assert t !== 0 || x === 0 */
  const p = c * x;
  /** @assert t !== 0 || p === 0 */
  const q = p * x;
  /** @assert t !== 0 || q === 0 */
  return q + b;
};

/**
 * Quadratic easing out
 * @requires 0 <= t && t <= d && 1 <= d && d <= 1e9
 * @requires Number.isFinite(b) && Number.isFinite(c)
 * @ensures start: t !== 0 || result === b
 */
export const easeOutQuad: TEasingFunction = (t, b, c, d) => {
  const x = t / d;
  /** @assert t !== 0 || x === 0 */
  const p = -c * x;
  /** @assert t !== 0 || p === 0 */
  const q = p * (x - 2);
  /** @assert t !== 0 || q === 0 */
  return q + b;
};

/**
 * Quadratic easing in and out
 * @requires 0 <= t && t <= d && 1 <= d && d <= 1e9
 * @requires Number.isFinite(b) && Number.isFinite(c)
 * @ensures start: t !== 0 || result === b
 */
export const easeInOutQuad: TEasingFunction = (t, b, c, d) => {
  const x = t / (d / 2);
  /** @assert t !== 0 || x === 0 */
  if (x < 1) {
    const p = Math.pow(x, 2);
    /** @assert t !== 0 || p === 0 */
    const q = (c / 2) * p;
    /** @assert t !== 0 || q === 0 */
    return q + b;
  }
  /** @assert t !== 0 */
  const y = x - 1;
  return (-c / 2) * (y * (y - 2) - 1) + b;
};
