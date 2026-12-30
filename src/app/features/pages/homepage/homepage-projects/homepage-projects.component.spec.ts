// The `home-projects` Brief, criteria 1 to 3: the whole app with its real pages,
// on the site's own routes. The texts are written here as the Brief's tables
// have them, never read from the application. Criterion 4 is in
// `homepage-projects.pictures.spec.ts`.
import { mountApp } from '../../../../../testing/mount-app';
import { restoreDocument } from '../../../../../testing/restore-document';

const SECTION = 'app-homepage-projects';

const AGENTS = [
  'Herald',
  'Loremaster',
  'Artificer',
  'Sentinel',
  'Warden',
  'Quartermaster',
  'Scribe',
];

// Each agent's name, its role and the approval next to it.
function agentRows(roles: string[], approved: string): string[] {
  return AGENTS.flatMap((name, index) => [name, roles[index], approved]);
}

const ENGLISH = {
  address: '/',
  lang: 'en',
  heading: 'Selected work',
  texts: [
    'Selected work',
    'Dell Technologies',
    'I design and build internal tools for test monitoring and management. I also develop A/B tests for Dell’s global e\u2011commerce and act as focal point between development, QA and performance analysis.',
    'Angular',
    'Node.js',
    'Express',
    'MongoDB',
    'Adobe Target',
    'A',
    'B',
    'Guildhall',
    'A command-line tool that sets up a project for work with AI agents. It installs 11 sets of engineering standards and seven agents, each with its own role.',
    'Nothing moves forward until I approve each step, so speed never replaces review.',
    'Node.js',
    'CLI',
    'Claude Code',
    'View code',
    ...agentRows(
      ['Product', 'Architecture', 'Code', 'Tests', 'Review', 'Deploy', 'Docs'],
      'Approved',
    ),
    'Storva',
    'A gym workout tracker that installs on the phone and works fully offline. I plan workouts, record each set, time my rests and follow my progress. All data stays on the device.',
    'Next.js',
    'React',
    'TypeScript',
    'IndexedDB',
    'View code',
    'Pantry Planner',
    'An Android app that sorts the shopping list in the order of the store’s aisles.',
    'See project',
    'Sticker Story',
    'A web app that turns children’s chores into a game. My final degree project, built on my own with Angular and Node.js.',
  ],
  links: [
    ['https://github.com/renangirardi/guildhall', 'View code: Guildhall'],
    ['https://github.com/renangirardi/storva', 'View code: Storva'],
    ['/projects/pantry-planner', 'See project: Pantry Planner'],
  ],
  linkLabels: ['View code', 'View code', 'See project'],
};

const PORTUGUESE: typeof ENGLISH = {
  address: '/pt',
  lang: 'pt-BR',
  heading: 'Projetos em destaque',
  texts: [
    'Projetos em destaque',
    'Dell Technologies',
    'Projeto e desenvolvo ferramentas internas de monitoramento e gestão de testes. Também desenvolvo testes A/B para o e\u2011commerce global da Dell, como ponto focal entre desenvolvimento, QA e análise de resultados.',
    'Angular',
    'Node.js',
    'Express',
    'MongoDB',
    'Adobe Target',
    'A',
    'B',
    'Guildhall',
    'Uma ferramenta de linha de comando que prepara um projeto para o trabalho com agentes de IA. Ela instala 11 conjuntos de padrões de engenharia e sete agentes, cada um com um papel.',
    'Nada avança sem a minha aprovação em cada etapa, para que a velocidade nunca substitua a revisão.',
    'Node.js',
    'CLI',
    'Claude Code',
    'Ver código',
    ...agentRows(
      [
        'Produto',
        'Arquitetura',
        'Código',
        'Testes',
        'Revisão',
        'Publicação',
        'Documentação',
      ],
      'Aprovado',
    ),
    'Storva',
    'Um app de treinos de academia que se instala no celular e funciona sem internet. Nele eu monto treinos, registro cada série, cronometro descansos e acompanho minha evolução. Os dados ficam só no aparelho.',
    'Next.js',
    'React',
    'TypeScript',
    'IndexedDB',
    'Ver código',
    'Pantry Planner',
    'Um app Android que ordena a lista de compras pelos corredores da loja.',
    'Ver projeto',
    'Sticker Story',
    'Um app web que transforma as tarefas das crianças em jogo. Meu projeto final da faculdade, feito sozinho com Angular e Node.js.',
  ],
  links: [
    ['https://github.com/renangirardi/guildhall', 'Ver código: Guildhall'],
    ['https://github.com/renangirardi/storva', 'Ver código: Storva'],
    ['/pt/projects/pantry-planner', 'Ver projeto: Pantry Planner'],
  ],
  linkLabels: ['Ver código', 'Ver código', 'Ver projeto'],
};

const HEADINGS = [
  'Dell Technologies',
  'Guildhall',
  'Storva',
  'Pantry Planner',
  'Sticker Story',
];

function setUp() {
  restoreDocument();
  const site = mountApp();
  const section = () => site.app.querySelector<HTMLElement>(SECTION)!;
  const all = <T extends Element = HTMLElement>(selector: string) =>
    Array.from(section().querySelectorAll<T>(selector));

  return {
    site,
    section,
    all,
    texts: () => site.textsOf(SECTION),
    links: () =>
      all('a').map((link) => [
        link.getAttribute('href'),
        link.getAttribute('aria-label'),
      ]),
  };
}

describe('Home projects, criterion 1: texts', () => {
  const page = setUp();

  for (const expected of [ENGLISH, PORTUGUESE]) {
    const { address } = expected;

    it(`comes right after the opening at ${address}`, async () => {
      await page.site.open(address);

      const opening = page.site.app.querySelector('app-homepage-opening')!;
      expect(opening.nextElementSibling).toBe(page.section());
    });

    it(`shows the approved texts, in order, when ${address} is opened directly`, async () => {
      await page.site.open(address);

      expect(page.texts()).toEqual(expected.texts);
    });

    it(`has one h2 and five h3, in order, at ${address}`, async () => {
      await page.site.open(address);

      expect(
        page
          .all('h1, h2, h3, h4, h5, h6, [role="heading"]')
          .map((h) => [h.tagName, h.textContent!.trim()]),
      ).toEqual([
        ['H2', expected.heading],
        ...HEADINGS.map((name) => ['H3', name]),
      ]);
    });
  }

  for (const [from, to] of [
    [ENGLISH, PORTUGUESE],
    [PORTUGUESE, ENGLISH],
  ]) {
    it(`changes its texts, links and names from ${from.address} to ${to.address} without a reload`, async () => {
      await page.site.open(from.address);

      await page.site.open(to.address);

      expect(page.site.router.url).toBe(to.address);
      expect(page.texts()).toEqual(to.texts);
      expect(page.links()).toEqual(to.links);
      expect(page.section().querySelector('[lang]')!.getAttribute('lang')).toBe(
        to.lang,
      );
    });
  }

  for (const address of ['/?x=1', '/pt#top']) {
    it(`ignores the query string or fragment of ${address}`, async () => {
      const expected = address.startsWith('/pt') ? PORTUGUESE : ENGLISH;

      await page.site.open(address);

      expect(page.texts()).toEqual(expected.texts);
      expect(page.links()).toEqual(expected.links);
    });
  }
});

describe('Home projects, criterion 2: links', () => {
  const page = setUp();

  for (const expected of [ENGLISH, PORTUGUESE]) {
    const { address } = expected;

    it(`has exactly three links at ${address}, with their destinations and accessible names`, async () => {
      await page.site.open(address);

      expect(page.links()).toEqual(expected.links);
      expect(page.all('a').map((link) => link.textContent!.trim())).toEqual(
        expected.linkLabels,
      );
    });

    it(`opens its links in the same tab at ${address}`, async () => {
      await page.site.open(address);

      expect(page.all('a[target]')).toEqual([]);
    });

    it(`has no Tab stop but its three links at ${address}`, async () => {
      await page.site.open(address);

      const stops = page.all('*').filter((element) => element.tabIndex >= 0);
      expect(stops.length).toBe(3);
      expect(stops).toEqual(page.all('a[href]'));
    });

    it(`opens the Pantry Planner page from ${address} without a reload`, async () => {
      const destination = expected.links[2][0]!;
      await page.site.open(address);
      let handledByTheApp = false;
      // Runs after the link's own handler. Cancelling here keeps a plain link,
      // which would fail the test, from unloading the test page.
      const watch = (event: Event) => {
        handledByTheApp = event.defaultPrevented;
        event.preventDefault();
      };
      window.addEventListener('click', watch);

      page.all('a')[2].click();
      window.removeEventListener('click', watch);
      await page.site.settle();
      await page.site.settle();

      expect(handledByTheApp).toBeTrue();
      expect(page.site.router.url).toBe(destination);
      expect(
        page.site.app.querySelector('app-inner-banner')!.textContent,
      ).toContain('Pantry Planner');
    });
  }
});

describe('Home projects, criterion 3: language marking', () => {
  const page = setUp();

  // `app.texts.spec.ts` covers the language of each text on the page. This
  // covers the names that are attributes, and the single mark of the section.
  for (const { address, lang } of [ENGLISH, PORTUGUESE]) {
    it(`marks the section once, around every text and name, as ${lang} at ${address}`, async () => {
      await page.site.open(address);

      const marked = page.all('[lang]');
      expect(marked).toEqual([page.section().firstElementChild as HTMLElement]);
      expect(marked[0].getAttribute('lang')).toBe(lang);
      const named = page.all('[alt], [aria-label]');
      expect(named.length).toBe(8);
      for (const element of named) {
        expect(element.closest('[lang]')).toBe(marked[0]);
      }
    });
  }
});
