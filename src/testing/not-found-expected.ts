// What the specs of the `not-found-page` Brief expect of the page. The texts and
// addresses are written here as the Brief has them, never read from the
// application.
export const PAGE = 'app-not-found';

export const ENGLISH = {
  lang: 'en',
  texts: [
    'Page not found',
    'This address doesn’t exist, or the page has moved.',
    'Go to the home page',
    'See projects',
  ],
  title: 'Renan Girardi - Page not found',
  links: ['/', '/projects'],
};

export const PORTUGUESE: typeof ENGLISH = {
  lang: 'pt-BR',
  texts: [
    'Página não encontrada',
    'Este endereço não existe ou a página mudou de lugar.',
    'Ir para o início',
    'Ver projetos',
  ],
  title: 'Renan Girardi - Página não encontrada',
  links: ['/pt', '/pt/projects'],
};

/** Call inside a `describe`, with the application that `startApp` started. */
export function notFoundPage(site: { app: HTMLElement }) {
  const all = <T extends Element = HTMLElement>(selector: string) =>
    Array.from(site.app.querySelectorAll<T>(selector));
  // What is drawn between the header and the footer.
  const drawn = () =>
    all('router-outlet ~ *').map((element) => element.tagName.toLowerCase());
  const hrefs = () => all(`${PAGE} a`).map((link) => link.getAttribute('href'));
  const textsOfPage = () => {
    const walker = document.createTreeWalker(
      site.app.querySelector(PAGE)!,
      NodeFilter.SHOW_TEXT,
    );
    const texts: string[] = [];
    while (walker.nextNode()) {
      const text = walker.currentNode.textContent!.trim();
      if (text) texts.push(text);
    }
    return texts;
  };

  function expectNotFound(expected: typeof ENGLISH): void {
    expect(drawn()).toEqual([PAGE]);
    expect(textsOfPage()).toEqual(expected.texts);
    expect(document.title).toBe(expected.title);
    expect(document.documentElement.lang).toBe(expected.lang);
    const translated = all(`${PAGE} :is(h1, p, a)`);
    expect(
      translated.map((e) => e.closest('[lang]')!.getAttribute('lang')),
    ).toEqual([expected.lang, expected.lang, expected.lang, expected.lang]);
    expect(all('h1').map((h) => h.textContent!.trim())).toEqual([
      expected.texts[0],
    ]);
    expect(hrefs()).toEqual(expected.links);
  }

  return { all, drawn, expectNotFound };
}
