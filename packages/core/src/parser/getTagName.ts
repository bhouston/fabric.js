/**
 * The name of an SVG element without the prefix `svg:`
 */
export const getTagName = (node: Element): string =>
  node.tagName.replace('svg:', '');
