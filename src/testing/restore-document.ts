// What the application changes outside itself, put back after each test. Call
// it inside a `describe`.
export function restoreDocument(): void {
  let language: string;
  let title: string;
  beforeEach(() => {
    language = document.documentElement.lang;
    title = document.title;
  });
  afterEach(() => {
    document.documentElement.lang = language;
    document.title = title;
  });
}
