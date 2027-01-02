/**
 * Positions in a text, given as a list of characters
 */

/**
 * The start of the line at a position
 * @numeric int
 * @requires startFrom >= 0 && startFrom <= text.length
 * @ensures range: result >= 0 && result <= startFrom
 * @ensures lineStart: result === 0 || text[result - 1] === '\n'
 * @ensures sameLine: startFrom === 0 || text[startFrom - 1] !== '\n' || result === startFrom
 */
export function lineStartAt(
  text: readonly string[],
  startFrom: number,
): number {
  let index = startFrom;
  /**
   * @invariant index >= 0 && index <= startFrom
   * @invariant index === startFrom || text[startFrom - 1] !== '\n'
   * @decreases index
   */
  while (index > 0 && text[index - 1] !== '\n') {
    index--;
  }
  return index;
}

/**
 * The end of the line at a position
 * @numeric int
 * @requires startFrom >= 0 && startFrom <= text.length
 * @ensures range: result >= startFrom && result <= text.length
 * @ensures lineEnd: result === text.length || text[result] === '\n'
 */
export function lineEndAt(text: readonly string[], startFrom: number): number {
  let index = startFrom;
  /**
   * @invariant index >= startFrom && index <= text.length
   * @decreases text.length - index
   */
  while (index < text.length && text[index] !== '\n') {
    index++;
  }
  return index;
}

/**
 * The start of a selection that keeps its other end
 * @requires !Number.isNaN(anchor) && !Number.isNaN(position)
 * @ensures order: result <= anchor && result <= position
 * @ensures one: result === anchor || result === position
 */
export function selectionStartOf(anchor: number, position: number): number {
  return position > anchor ? anchor : position;
}

/**
 * The end of a selection that keeps its other end
 * @requires !Number.isNaN(anchor) && !Number.isNaN(position)
 * @ensures order: result >= anchor && result >= position
 * @ensures one: result === anchor || result === position
 */
export function selectionEndOf(anchor: number, position: number): number {
  return position > anchor ? position : anchor;
}

/**
 * A coordinate of the hidden text area, inside the canvas
 * @requires max >= 0 && !Number.isNaN(value)
 * @ensures range: result >= 0 && result <= max
 * @ensures kept: value < 0 || value > max || result === value
 */
export function insideCanvas(value: number, max: number): number {
  const positive = value < 0 ? 0 : value;
  return positive > max ? max : positive;
}
