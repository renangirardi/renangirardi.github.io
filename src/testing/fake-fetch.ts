/**
 * Answers every `fetch` of the test with its own copy of `data`, as a new
 * response would.
 */
export function fakeFetch(data: unknown): jasmine.Spy<typeof window.fetch> {
  return spyOn(window, 'fetch').and.callFake(() =>
    Promise.resolve({
      json: () => Promise.resolve(structuredClone(data)),
    } as Response),
  );
}
