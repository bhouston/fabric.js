import type { TMat2D, TRadian } from './basicTypes';
import { cos } from './util/misc/cos';
import { sin } from './util/misc/sin';

export interface XY {
  x: number;
  y: number;
}

/**
 * Adaptation of work of Kevin Lindsey(kevin@kevlindev.com)
 */
export class Point implements XY {
  x: number = 0;

  y: number = 0;

  constructor();
  constructor(x: number, y: number);
  constructor(point?: XY);
  constructor(arg0: number | XY = 0, y = 0) {
    const px: number = typeof arg0 === 'object' ? arg0.x : arg0;
    const py: number = typeof arg0 === 'object' ? arg0.y : y;
    this.x = px;
    this.y = py;
  }

  /**
   * Adds another point to this one and returns a new one with the sum
   * @param {XY} that
   * @return {Point} new Point instance with added values
   */
  add(that: XY): Point {
    return new Point(this.x + that.x, this.y + that.y);
  }

  /**
   * Adds another point to this one
   * @param {XY} that
   * @return {Point} thisArg
   * @deprecated
   * @ensures result === this && Object.is(this.x, old(this.x) + old(that.x)) && Object.is(this.y, old(this.y) + old(that.y))
   */
  addEquals(that: XY): Point {
    this.x += that.x;
    this.y += that.y;
    return this;
  }

  /**
   * Adds value to this point and returns a new one
   * @param {Number} scalar
   * @return {Point} new Point with added value
   */
  scalarAdd(scalar: number): Point {
    return new Point(this.x + scalar, this.y + scalar);
  }

  /**
   * Adds value to this point
   * @param {number} scalar
   * @return {Point} thisArg
   * @deprecated
   * @ensures result === this && Object.is(this.x, old(this.x) + scalar) && Object.is(this.y, old(this.y) + scalar)
   */
  scalarAddEquals(scalar: number): Point {
    this.x += scalar;
    this.y += scalar;
    return this;
  }

  /**
   * Subtracts another point from this point and returns a new one
   * @param {XY} that
   * @return {Point} new Point object with subtracted values
   */
  subtract(that: XY): Point {
    return new Point(this.x - that.x, this.y - that.y);
  }

  /**
   * Subtracts another point from this point
   * @param {XY} that
   * @return {Point} thisArg
   * @deprecated
   * @ensures result === this && Object.is(this.x, old(this.x) - old(that.x)) && Object.is(this.y, old(this.y) - old(that.y))
   */
  subtractEquals(that: XY): Point {
    this.x -= that.x;
    this.y -= that.y;
    return this;
  }

  /**
   * Subtracts value from this point and returns a new one
   * @param {Number} scalar
   * @return {Point}
   */
  scalarSubtract(scalar: number): Point {
    return new Point(this.x - scalar, this.y - scalar);
  }

  /**
   * Subtracts value from this point
   * @param {number} scalar
   * @return {Point} thisArg
   * @deprecated
   * @ensures result === this && Object.is(this.x, old(this.x) - scalar) && Object.is(this.y, old(this.y) - scalar)
   */
  scalarSubtractEquals(scalar: number): Point {
    this.x -= scalar;
    this.y -= scalar;
    return this;
  }

  /**
   * Multiplies this point by another value and returns a new one
   * @param {XY} that
   * @return {Point}
   */
  multiply(that: XY): Point {
    return new Point(this.x * that.x, this.y * that.y);
  }

  /**
   * Multiplies this point by a value and returns a new one
   * @param {Number} scalar
   * @return {Point}
   */
  scalarMultiply(scalar: number): Point {
    return new Point(this.x * scalar, this.y * scalar);
  }

  /**
   * Multiplies this point by a value
   * @param {number} scalar
   * @return {Point} thisArg
   * @deprecated
   * @ensures result === this && Object.is(this.x, old(this.x) * scalar) && Object.is(this.y, old(this.y) * scalar)
   */
  scalarMultiplyEquals(scalar: number): Point {
    this.x *= scalar;
    this.y *= scalar;
    return this;
  }

  /**
   * Divides this point by another and returns a new one
   * @param {XY} that
   * @return {Point}
   */
  divide(that: XY): Point {
    return new Point(this.x / that.x, this.y / that.y);
  }

  /**
   * Divides this point by a value and returns a new one
   * @param {Number} scalar
   * @return {Point}
   */
  scalarDivide(scalar: number): Point {
    return new Point(this.x / scalar, this.y / scalar);
  }

  /**
   * Divides this point by a value
   * @param {number} scalar
   * @return {Point} thisArg
   * @deprecated
   * @ensures result === this && Object.is(this.x, old(this.x) / scalar) && Object.is(this.y, old(this.y) / scalar)
   */
  scalarDivideEquals(scalar: number): Point {
    this.x /= scalar;
    this.y /= scalar;
    return this;
  }

  /**
   * Returns true if this point is equal to another one
   * @param {XY} that
   * @return {boolean}
   * @ensures result === (this.x === that.x && this.y === that.y)
   */
  eq(that: XY): boolean {
    return this.x === that.x && this.y === that.y;
  }

  /**
   * Returns true if this point is less than another one
   * @param {XY} that
   * @return {boolean}
   * @ensures result === (that.x > this.x && that.y > this.y)
   */
  lt(that: XY): boolean {
    return this.x < that.x && this.y < that.y;
  }

  /**
   * Returns true if this point is less than or equal to another one
   * @param {XY} that
   * @return {boolean}
   * @ensures result === (that.x >= this.x && that.y >= this.y)
   */
  lte(that: XY): boolean {
    return this.x <= that.x && this.y <= that.y;
  }

  /**

   * Returns true if this point is greater another one
   * @param {XY} that
   * @return {boolean}
   * @ensures result === (that.x < this.x && that.y < this.y)
   */
  gt(that: XY): boolean {
    return this.x > that.x && this.y > that.y;
  }

  /**
   * Returns true if this point is greater than or equal to another one
   * @param {XY} that
   * @return {boolean}
   * @ensures result === (that.x <= this.x && that.y <= this.y)
   */
  gte(that: XY): boolean {
    return this.x >= that.x && this.y >= that.y;
  }

  /**
   * Returns new point which is the result of linear interpolation with this one and another one
   * @param {XY} that
   * @param {Number} t , position of interpolation, between 0 and 1 default 0.5
   * @return {Point}
   */
  lerp(that: XY, t = 0.5): Point {
    t = Math.max(Math.min(1, t), 0);
    return new Point(
      this.x + (that.x - this.x) * t,
      this.y + (that.y - this.y) * t,
    );
  }

  /**
   * Returns distance from this point and another one
   * @param {XY} that
   * @return {number}
   * @requires Math.abs(this.x) <= 1000000 && Math.abs(this.y) <= 1000000 && Math.abs(that.x) <= 1000000 && Math.abs(that.y) <= 1000000
   * @ensures notNegative: result >= 0
   * @ensures same: implies(this.x === that.x && this.y === that.y, result === 0)
   */
  distanceFrom(that: XY): number {
    const dx = this.x - that.x;
    /** @assert this.x !== that.x || dx === 0 */
    const dy = this.y - that.y;
    /** @assert this.y !== that.y || dy === 0 */
    const sum = dx * dx + dy * dy;
    /** @assert dx !== 0 || dy !== 0 || sum === 0 */
    return Math.sqrt(sum);
  }

  /**
   * Returns the point between this point and another one
   * @param {XY} that
   * @return {Point}
   */
  midPointFrom(that: XY): Point {
    return this.lerp(that);
  }

  /**
   * Returns a new point which is the min of this and another one
   * @param {XY} that
   * @return {Point}
   */
  min(that: XY): Point {
    return new Point(Math.min(this.x, that.x), Math.min(this.y, that.y));
  }

  /**
   * Returns a new point which is the max of this and another one
   * @param {XY} that
   * @return {Point}
   */
  max(that: XY): Point {
    return new Point(Math.max(this.x, that.x), Math.max(this.y, that.y));
  }

  /**
   * Returns string representation of this point
   * @return {String}
   */
  toString(): string {
    return `${this.x},${this.y}`;
  }

  /**
   * Sets x/y of this point
   * @param {number} x
   * @param {number} y
   * @ensures result === this && Object.is(this.x, x) && Object.is(this.y, y)
   */
  setXY(x: number, y: number) {
    this.x = x;
    this.y = y;
    return this;
  }

  /**
   * Sets x of this point
   * @param {number} x
   * @ensures result === this && Object.is(this.x, x) && Object.is(this.y, old(this.y))
   */
  setX(x: number) {
    this.x = x;
    return this;
  }

  /**
   * Sets y of this point
   * @param {number} y
   * @ensures result === this && Object.is(this.x, old(this.x)) && Object.is(this.y, y)
   */
  setY(y: number) {
    this.y = y;
    return this;
  }

  /**
   * Sets x/y of this point from another point
   * @param {XY} that
   * @ensures result === this && Object.is(this.x, old(that.x)) && Object.is(this.y, old(that.y))
   */
  setFromPoint(that: XY) {
    this.x = that.x;
    this.y = that.y;
    return this;
  }

  /**
   * Swaps x/y of this point and another point
   * @param {XY} that
   * @ensures Object.is(this.x, old(that.x)) && Object.is(this.y, old(that.y))
   * @ensures Object.is(that.x, old(this.x)) && Object.is(that.y, old(this.y))
   */
  swap(that: XY) {
    const x = this.x;
    const y = this.y;
    this.x = that.x;
    this.y = that.y;
    that.x = x;
    that.y = y;
  }

  /**
   * return a cloned instance of the point
   * @return {Point}
   */
  clone(): Point {
    return new Point(this.x, this.y);
  }

  /**
   * Rotates `point` around `origin` with `radians`
   * @param {XY} origin The origin of the rotation
   * @param {TRadian} radians The radians of the angle for the rotation
   * @return {Point} The new rotated point
   */
  rotate(radians: TRadian, origin: XY = ZERO): Point {
    // TODO benchmark and verify the add and subtract how much cost
    // and then in case early return if no origin is passed
    const sinus = sin(radians);
    const cosinus = cos(radians);
    const p = this.subtract(origin);
    const rotated = new Point(
      p.x * cosinus - p.y * sinus,
      p.x * sinus + p.y * cosinus,
    );
    return rotated.add(origin);
  }

  /**
   * Apply transform t to point p
   * @param  {TMat2D} t The transform
   * @param  {Boolean} [ignoreOffset] Indicates that the offset should not be applied
   * @return {Point} The transformed point
   */
  transform(t: TMat2D, ignoreOffset = false): Point {
    return new Point(
      t[0] * this.x + t[2] * this.y + (ignoreOffset ? 0 : t[4]),
      t[1] * this.x + t[3] * this.y + (ignoreOffset ? 0 : t[5]),
    );
  }
}

export const ZERO = new Point(0, 0);
