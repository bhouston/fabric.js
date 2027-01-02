/**
 * Calculations of the text layout, without objects and contexts
 */

/**
 * The offset of a line from the left of the text, or from the right for text from right to left
 * @requires Math.abs(lineDiff) <= 1000000
 * @ensures justified: textAlign !== 'justify' || result === 0
 * @ensures wrapped: isEndOfWrapping || (textAlign !== 'justify-left' && textAlign !== 'justify-center' && textAlign !== 'justify-right') || result === 0
 * @ensures start: textAlign !== 'left' || isRtl || result === 0
 * @ensures end: textAlign !== 'right' || result === (isRtl ? 0 : lineDiff)
 * @ensures center: textAlign !== 'center' || result === (isRtl ? -lineDiff / 2 : lineDiff / 2)
 */
export function lineOffset(
  textAlign: string,
  isRtl: boolean,
  isEndOfWrapping: boolean,
  lineDiff: number,
): number {
  if (
    textAlign === 'justify' ||
    (textAlign === 'justify-center' && !isEndOfWrapping) ||
    (textAlign === 'justify-right' && !isEndOfWrapping) ||
    (textAlign === 'justify-left' && !isEndOfWrapping)
  ) {
    return 0;
  }
  const isCenter = textAlign === 'center' || textAlign === 'justify-center';
  const isRight = textAlign === 'right' || textAlign === 'justify-right';
  const isLeft = textAlign === 'left' || textAlign === 'justify-left';
  if (isRtl) {
    return isRight ? 0 : isLeft ? -lineDiff : isCenter ? -lineDiff / 2 : 0;
  }
  return isCenter ? lineDiff / 2 : isRight ? lineDiff : 0;
}

/**
 * The start of the text on a path
 * @requires pathLength >= 0 && pathLength <= 1000000 && width >= 0 && width <= 1000000
 * @ensures left: textAlign !== 'left' || result === (reverse ? pathLength - width : 0)
 * @ensures right: textAlign !== 'right' || result === (reverse ? 0 : pathLength - width)
 * @ensures center: textAlign !== 'center' || result === (pathLength - width) / 2
 */
export function startOnPath(
  textAlign: string,
  reverse: boolean,
  pathLength: number,
  width: number,
): number {
  switch (textAlign) {
    case 'left':
      return reverse ? pathLength - width : 0;
    case 'center':
      return (pathLength - width) / 2;
    case 'right':
      return reverse ? 0 : pathLength - width;
    default:
      return 0;
  }
}

/**
 * The space between two characters. The spacing is in thousandths of the font size
 * @requires fontSize >= 0 && fontSize <= 100000 && Math.abs(charSpacing) <= 100000
 * @ensures none: charSpacing !== 0 || result === 0
 * @ensures sign: charSpacing >= 0 ? result >= 0 : result <= 0
 */
export function charSpacingWidth(
  fontSize: number,
  charSpacing: number,
): number {
  if (charSpacing !== 0) {
    return (fontSize * charSpacing) / 1000;
  }
  return 0;
}

/**
 * The part of the thickness of a decoration that is above its offset
 * @ensures known: result === (type === 'linethrough' ? 0.5 : type === 'overline' ? 1 : 0)
 */
export function decorationAligner(type: string): number {
  return type === 'linethrough' ? 0.5 : type === 'overline' ? 1 : 0;
}

/**
 * The thickness of a decoration. The value is in thousandths of the font size
 * @requires fontSize >= 0 && fontSize <= 100000 && thickness >= 0 && thickness <= 100000
 * @ensures positive: result >= 0
 */
export function decorationSize(fontSize: number, thickness: number): number {
  return (fontSize * thickness) / 1000;
}

/**
 * The left side of a box in the text. For text from right to left the boxes are mirrored
 * @requires Math.abs(start) <= 1000000 && boxWidth >= 0 && boxWidth <= 1000000 && width >= 0 && width <= 1000000
 * @ensures plain: isRtl || result === start
 * @ensures mirrored: !isRtl || result === width - start - boxWidth
 */
export function boxLeft(
  start: number,
  boxWidth: number,
  width: number,
  isRtl: boolean,
): number {
  return isRtl ? width - start - boxWidth : start;
}

/**
 * The horizontal start of the text from its center
 * @requires width >= 0 && width < Infinity
 * @ensures ltr: !isLtr || result === -width / 2
 * @ensures rtl: isLtr || result === width / 2
 */
export function textStart(width: number, isLtr: boolean): number {
  return isLtr ? -width / 2 : width / 2;
}

/**
 * The space that justified text adds to each space of a line
 * @requires width <= 1000000 && lineWidth >= 0 && lineWidth <= width && spaces >= 1 && spaces <= 1000000
 * @ensures full: width !== lineWidth || result === 0
 */
export function justifiedSpace(
  width: number,
  lineWidth: number,
  spaces: number,
): number {
  const free = width - lineWidth;
  /** @assert width !== lineWidth || free === 0 */
  return free / spaces;
}

/**
 * Whether the pointer is nearer to the end of a character than to its start
 * @requires Math.abs(x) <= 1000000 && start >= 0 && start <= end && end <= 1000000
 * @ensures end: x !== end || result
 * @ensures start: x !== start || start === end || !result
 */
export function isNearEnd(x: number, start: number, end: number): boolean {
  const toStart = x - start;
  /** @assert x !== start || toStart === 0 */
  const toEnd = x - end;
  /** @assert x !== start || start === end || toEnd < 0 */
  return Math.abs(toEnd) <= Math.abs(toStart);
}

/**
 * The offset of the text cursor on a line, from the side where the text starts
 * @requires Math.abs(lineLeftOffset) <= 1000000 && Math.abs(charLeft) <= 1000000
 * @ensures plain: isRtl || charLeft < 0 || result === lineLeftOffset + charLeft
 * @ensures start: charLeft > 0 || isRtl || result === lineLeftOffset
 * @ensures mirrored: !(isRtl && textAlign === 'right' && lineLeftOffset === 0 && charLeft >= 0) || result === -charLeft
 * @ensures left: !(isRtl && (textAlign === 'left' || textAlign === 'center') && charLeft >= 0) || result === lineLeftOffset - charLeft
 */
export function cursorOffset(
  textAlign: string,
  isRtl: boolean,
  lineLeftOffset: number,
  charLeft: number,
): number {
  const offset = charLeft > 0 ? charLeft : 0;
  if (isRtl) {
    if (
      textAlign === 'right' ||
      textAlign === 'justify' ||
      textAlign === 'justify-right'
    ) {
      return -(lineLeftOffset + offset);
    }
    if (
      textAlign === 'left' ||
      textAlign === 'justify-left' ||
      textAlign === 'center' ||
      textAlign === 'justify-center'
    ) {
      return lineLeftOffset - offset;
    }
  }
  return lineLeftOffset + offset;
}
