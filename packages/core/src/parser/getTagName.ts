/**
 * The name of an SVG element without the prefix `svg:`
 * @ensures same: node.tagName.includes('svg:') || result === node.tagName
 */
export const getTagName = (node: Element): string =>
  node.tagName.replace('svg:', '');
