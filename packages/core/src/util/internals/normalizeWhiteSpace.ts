/**
 * The text with one space for each part of white space
 */
export const normalizeWs = (value: string): string =>
  value.replace(/\s+/g, ' ');
