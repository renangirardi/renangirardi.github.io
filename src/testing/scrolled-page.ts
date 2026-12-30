// Where the window is on a page with a footer, and how to wait for it. The
// specs of "Contact" use these.

// The browser keeps the view still by itself when content above it grows,
// which would hide whether the site does. Undone by the returned function.
export function withoutScrollAnchoring(): () => void {
  document.documentElement.style.setProperty('overflow-anchor', 'none');
  return () => {
    document.documentElement.style.removeProperty('overflow-anchor');
    window.scrollTo(0, 0);
  };
}

/** A block of the given height, standing for content of the page. */
export function block(height: number): HTMLElement {
  const element = document.createElement('div');
  element.style.height = `${height}px`;
  return element;
}

/**
 * Two frames of the browser: a scroll event or a change of size made before
 * has been told to whoever listens by the time it resolves.
 */
export function nextFrames(): Promise<void> {
  return new Promise((done) =>
    requestAnimationFrame(() => requestAnimationFrame(() => done())),
  );
}

/** Waits frame by frame, and fails naming what never happened. */
export async function waitFor(
  condition: () => boolean,
  what: string,
): Promise<void> {
  const end = performance.now() + 3000;
  while (!condition()) {
    if (performance.now() > end) throw new Error(`Never happened: ${what}`);
    await new Promise((done) => requestAnimationFrame(done));
  }
}

/**
 * The top of the footer at the top of the window, or, for a footer shorter than
 * the window, the page scrolled to its end.
 */
export function footerInView(): boolean {
  const page = document.documentElement;
  const { top } = document.getElementById('contact')!.getBoundingClientRect();
  const atEnd = page.scrollHeight - page.clientHeight - window.scrollY <= 1;
  return top >= -1 && top < page.clientHeight && (top <= 1 || atEnd);
}
