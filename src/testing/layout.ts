// What the layout specs of the Résumé sections read from a component laid out
// at a given width.
import { inNarrowFrame } from './narrow-frame';

// Lays the element out in a document of the given width, tall enough to have no
// scrollbar, and reads from it before removing it.
export function inWidth<T>(page: HTMLElement, width: number, read: () => T): T {
  const frame = inNarrowFrame(page);
  const element = frame.window.frameElement as HTMLElement;
  element.style.width = `${width}px`;
  element.style.height = '6000px';
  element.style.border = '0';
  const result = read();
  frame.remove();
  return result;
}

export const styleOf = (element: Element) =>
  element.ownerDocument.defaultView!.getComputedStyle(element);
export const box = (element: Element) => element.getBoundingClientRect();

export const textBox = (element: Element) => {
  const range = element.ownerDocument.createRange();
  range.selectNodeContents(element);
  return range.getBoundingClientRect();
};

export const overflowOf = (page: HTMLElement) => {
  const root = page.ownerDocument.documentElement;
  return root.scrollWidth - root.clientWidth;
};

// The computed values of the named properties of the first match.
export function values(page: HTMLElement, selector: string, names: string[]) {
  const style = styleOf(page.querySelector(selector)!);
  return names.map((name) => style.getPropertyValue(name));
}

// A token as the browser writes it.
export function rgb(hex: string): string {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return `rgb(${r}, ${g}, ${b})`;
}

// The names of what moves: an animation or a transition.
export function moving(page: HTMLElement): string[] {
  return [page, ...Array.from(page.querySelectorAll('*'))].flatMap((element) =>
    [undefined, '::before', '::after']
      .map((pseudo) => getComputedStyle(element, pseudo))
      .filter(
        (style) =>
          style.animationName !== 'none' || style.transitionDuration !== '0s',
      )
      .map(() => element.getAttribute('class') ?? element.tagName),
  );
}

// With every text of `selector` at twice its own size: the texts that leave the
// screen or cover each other, and the sideways scroll.
export function enlarged(page: HTMLElement, width: number, selector: string) {
  const texts = Array.from(page.querySelectorAll<HTMLElement>(selector));
  const sizes = texts.map((e) => parseFloat(styleOf(e).fontSize));
  texts.forEach((e, i) => (e.style.fontSize = `${2 * sizes[i]}px`));
  const drawn = texts.map((element) => ({ element, rect: textBox(element) }));
  const name = ({ element }: { element: Element }) =>
    element.textContent!.trim();
  return {
    texts: texts.length,
    outside: drawn
      .filter(({ rect }) => rect.left < 0 || rect.right > width)
      .map(name),
    covering: drawn
      .filter(({ rect }, i) =>
        drawn
          .slice(i + 1)
          .some(
            ({ rect: other }) =>
              rect.right > other.left + 1 &&
              rect.left < other.right - 1 &&
              rect.bottom > other.top + 4 &&
              rect.top < other.bottom - 4,
          ),
      )
      .map(name),
    overflow: overflowOf(page),
  };
}
