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
