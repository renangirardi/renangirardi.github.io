import { currentPageMark } from './current-page-mark';

describe('currentPageMark', () => {
  // Address on screen, address of the link, whether it has pages under it,
  // and the mark.
  const rows: [string, string, boolean, 'page' | 'true' | null][] = [
    ['/about', '/about', false, 'page'],
    ['/projects', '/projects', true, 'page'],
    ['/projects/pantry-planner', '/projects', true, 'true'],
    ['/pt/about', '/pt/about', false, 'page'],
    ['/pt/projects/pantry-planner', '/pt/projects', true, 'true'],
    ['/about?x=1', '/about', false, 'page'],
    ['/about#contact', '/about', false, 'page'],
    ['/about?x=1#top', '/about', false, 'page'],
    ['/projects/pantry-planner?x=1#top', '/projects', true, 'true'],
    ['/about?from=/projects/x', '/about', false, 'page'],
    ['/about#/projects', '/projects', true, null],
    ['/projects/a/b', '/projects', true, null],
    ['/projectsx', '/projects', true, null],
    ['/projects-old/a', '/projects', true, null],
    ['/about/team', '/about', false, null],
    ['/pt/about', '/about', false, null],
    ['/about', '/pt/about', false, null],
    ['/pt', '/projects', true, null],
    ['/pt', '/pt/projects', true, null],
    ['/', '/about', false, null],
    ['', '/about', false, null],
  ];
  for (const [shown, link, hasPagesUnder, mark] of rows) {
    const under = hasPagesUnder ? 'with pages under it' : 'with none under it';
    it(`gives ${mark} to the link to ${link}, ${under}, on "${shown}"`, () => {
      expect(currentPageMark(shown, link, hasPagesUnder)).toBe(mark);
    });
  }

  it('takes a link to have no pages under it unless told', () => {
    expect(currentPageMark('/about/team', '/about')).toBeNull();
  });
});
