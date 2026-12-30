/**
 * Positions in a text, given as a list of characters
 */

/**
 * The start of the line at a position
 */
export function lineStartAt(
  text: readonly string[],
  startFrom: number,
): number {
  let index = startFrom;
  while (index > 0 && text[index - 1] !== '\n') {
    index--;
  }
  return index;
}

/**
 * The end of the line at a position
 */
export function lineEndAt(text: readonly string[], startFrom: number): number {
  let index = startFrom;
  while (index < text.length && text[index] !== '\n') {
    index++;
  }
  return index;
}

/**
 * The start of a selection that keeps its other end
 */
export function selectionStartOf(anchor: number, position: number): number {
  return position > anchor ? anchor : position;
}

/**
 * The end of a selection that keeps its other end
 */
export function selectionEndOf(anchor: number, position: number): number {
  return position > anchor ? position : anchor;
}

/**
 * A coordinate of the hidden text area, inside the canvas
 */
export function insideCanvas(value: number, max: number): number {
  const positive = value < 0 ? 0 : value;
  return positive > max ? max : positive;
}
