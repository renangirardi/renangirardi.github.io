import { takeViolations } from './network-violations';

describe('network guard', () => {
  it('should catch a fetch with no fake, although the caller hides the error', async () => {
    await fetch('https://example.invalid/unfaked.json').catch(() => undefined);

    expect(takeViolations()).toEqual([
      jasmine.stringContaining(
        'fetch without a fake: https://example.invalid/unfaked.json',
      ),
    ]);
  });
});

describe('Network guard on added scripts', () => {
  it('keeps a script from another host off the page and records it', () => {
    const script = document.createElement('script');
    script.src = 'https://example.invalid/badge.js';

    document.body.appendChild(script);

    expect(script.getAttribute('src')).toBeNull();
    expect(takeViolations()).toEqual([
      jasmine.stringContaining(
        'script from another host: https://example.invalid/badge.js',
      ),
    ]);
    script.remove();
  });
});
