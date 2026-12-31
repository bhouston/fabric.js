import { stripSelectorPart } from './calc';

export function selectorMatches(
  element: HTMLElement | SVGElement,
  selector: string,
) {
  selector = selector.toLowerCase();
  const nodeName = element.nodeName.toLowerCase();
  if (selector.startsWith(nodeName)) {
    selector = selector.slice(nodeName.length);
  }

  const id = element.getAttribute('id');
  if (id && selector) {
    selector = stripSelectorPart(selector, `#${id.toLowerCase()}`);
  }
  const classNames = element.getAttribute('class');
  if (classNames && selector) {
    const classes = classNames.toLowerCase().split(' ');
    for (let i = classes.length - 1; i >= 0 && selector; i--) {
      selector = stripSelectorPart(selector, `.${classes[i]}`);
    }
  }
  return selector.length === 0;
}
