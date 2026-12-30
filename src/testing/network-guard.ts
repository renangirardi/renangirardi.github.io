// Imported by test-main.ts, so it is on for every spec. It fails a test
// that calls `fetch` without a fake, or adds a script from another host to the
// page, even when the code under test catches the error. Both are blocked.
// Not covered: XMLHttpRequest, images, styles, fonts, iframes, WebSocket,
// sendBeacon, and a request made after the last test of the run. Nor a script
// added with ShadowRoot.append, Range.insertNode, document.write, setAttributeNS,
// or before/after/replaceWith on a text node.
import { recordViolation, takeViolations } from './network-violations';

type Method = (this: Node, ...args: unknown[]) => unknown;

const realSetTimeout = window.setTimeout.bind(window);
let runningSpec = '';
let lastSpec = 'no test';

function record(what: string): void {
  const when = runningSpec
    ? `during "${runningSpec}"`
    : `after "${lastSpec}" ended`;
  recordViolation(`Network guard: ${what} (${when})`);
}

function blockedFetch(input: RequestInfo | URL): Promise<Response> {
  const url = input instanceof Request ? input.url : String(input);
  record(`fetch without a fake: ${url}`);
  return Promise.reject(new TypeError(`Blocked by the network guard: ${url}`));
}

function isOtherHost(source: string): boolean {
  const url = new URL(source, document.baseURI);
  return /^https?:$/.test(url.protocol) && url.host !== window.location.host;
}

function blockScript(script: HTMLScriptElement): void {
  const source = script.getAttribute('src');
  if (source && isOtherHost(source)) {
    record(`script from another host: ${source}`);
    script.removeAttribute('src');
  }
}

function blockScriptsIn(node: unknown): void {
  // A node already in the page does not load again when it moves.
  if (!(node instanceof Node) || node.isConnected) return;
  if (node instanceof HTMLScriptElement) blockScript(node);
  if (node instanceof Element || node instanceof DocumentFragment) {
    node.querySelectorAll('script').forEach(blockScript);
  }
}

function guardInsertion(prototype: object, name: string): void {
  const methods = prototype as Record<string, Method>;
  const original = methods[name];
  methods[name] = function (this: Node, ...args: unknown[]) {
    if (this.isConnected) args.forEach(blockScriptsIn);
    return original.apply(this, args);
  };
}

function guardInsertions(): void {
  ['appendChild', 'insertBefore', 'replaceChild'].forEach((name) =>
    guardInsertion(Node.prototype, name),
  );
  [
    'append',
    'prepend',
    'before',
    'after',
    'replaceWith',
    'replaceChildren',
    'insertAdjacentElement',
  ].forEach((name) => guardInsertion(Element.prototype, name));
}

// A script already in the page loads as soon as it gets an address.
function guardScriptAddress(): void {
  const prototype = HTMLScriptElement.prototype;
  const property = Object.getOwnPropertyDescriptor(prototype, 'src')!;
  const setAttribute = prototype.setAttribute;
  const refused = (script: HTMLScriptElement, source: string) => {
    if (!script.isConnected || !isOtherHost(source)) return false;
    record(`script from another host: ${source}`);
    return true;
  };
  Object.defineProperty(prototype, 'src', {
    ...property,
    set(this: HTMLScriptElement, source: string) {
      if (!refused(this, String(source))) property.set!.call(this, source);
    },
  });
  prototype.setAttribute = function (name: string, value: string) {
    if (name.toLowerCase() === 'src' && refused(this, String(value))) return;
    setAttribute.call(this, name, value);
  };
}

// Waits one turn, so a request that was about to be made counts for this test.
async function failOnViolations(): Promise<void> {
  await new Promise<void>((resolve) => realSetTimeout(resolve));
  const found = takeViolations();
  if (found.length) fail(found.join('\n'));
}

window.fetch = blockedFetch;
guardInsertions();
guardScriptAddress();

jasmine.getEnv().addReporter({
  specStarted: (result) => {
    runningSpec = result.fullName;
  },
  specDone: (result) => {
    runningSpec = '';
    lastSpec = result.fullName;
  },
});

beforeEach(async () => {
  // A test that assigned `fetch` by hand must not leave the guard off.
  window.fetch = blockedFetch;
  await failOnViolations();
});
afterEach(failOnViolations);
afterAll(failOnViolations);
