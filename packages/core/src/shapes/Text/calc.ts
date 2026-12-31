/**
 * Calculations of the text layout, without objects and contexts
 */

/**
 * The offset of a line from the left of the text, or from the right for text from right to left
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
 */
export function decorationAligner(type: string): number {
  return type === 'linethrough' ? 0.5 : type === 'overline' ? 1 : 0;
}

/**
 * The thickness of a decoration. The value is in thousandths of the font size
 */
export function decorationSize(fontSize: number, thickness: number): number {
  return (fontSize * thickness) / 1000;
}

/**
 * The left side of a box in the text. For text from right to left the boxes are mirrored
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
 */
export function textStart(width: number, isLtr: boolean): number {
  return isLtr ? -width / 2 : width / 2;
}

/**
 * The space that justified text adds to each space of a line
 */
export function justifiedSpace(
  width: number,
  lineWidth: number,
  spaces: number,
): number {
  const free = width - lineWidth;
  return free / spaces;
}

/**
 * Whether the pointer is nearer to the end of a character than to its start
 */
export function isNearEnd(x: number, start: number, end: number): boolean {
  const toStart = x - start;
  const toEnd = x - end;
  return Math.abs(toEnd) <= Math.abs(toStart);
}

/**
 * The offset of the text cursor on a line, from the side where the text starts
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
