// Puts an element in a 375 px wide document with the page's styles, so that the
// styles for narrow screens apply whatever the size of the test browser.
export function inNarrowFrame(element: HTMLElement) {
  const frame = document.createElement('iframe');
  frame.style.width = '375px';
  frame.style.height = '667px';
  document.body.appendChild(frame);
  const inner = frame.contentDocument!;
  document
    .querySelectorAll('style, link[rel="stylesheet"]')
    .forEach((sheet) => inner.head.appendChild(sheet.cloneNode(true)));
  inner.body.appendChild(element);
  return { window: frame.contentWindow!, remove: () => frame.remove() };
}
