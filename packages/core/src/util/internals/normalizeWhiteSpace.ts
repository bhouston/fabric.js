/**
 * The text with one space for each part of white space
 * @ensures empty: value !== '' || result === ''
 */
export const normalizeWs = (value: string): string =>
  value.replace(/\s+/g, ' ');
