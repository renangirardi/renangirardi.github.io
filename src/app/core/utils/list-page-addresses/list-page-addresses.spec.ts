import {
  listMissingAddresses,
  listPageAddresses,
  RouteEntry,
} from './list-page-addresses';

const PROJECT_PAGE: RouteEntry = { path: 'projects/:route' };

describe('listPageAddresses', () => {
  it('gives one address to each page, in the order of the routes', () => {
    const addresses = listPageAddresses(
      [{ path: 'zebra' }, { path: 'docs/apple-2' }],
      [],
    );

    expect(addresses).toEqual(['/zebra', '/docs/apple-2']);
  });

  it('gives no address to the home page, which already has its file', () => {
    expect(listPageAddresses([{ path: '' }], [])).toEqual([]);
  });

  it('gives no address to the route that matches anything', () => {
    expect(listPageAddresses([{ path: 'a' }, { path: '**' }], [])).toEqual([
      '/a',
    ]);
  });

  it('gives one address to each project of the project page', () => {
    const addresses = listPageAddresses([PROJECT_PAGE], ['zebra', 'apple-2']);

    expect(addresses).toEqual(['/projects/zebra', '/projects/apple-2']);
  });

  it('gives the project page no address when there is no project', () => {
    expect(listPageAddresses([PROJECT_PAGE], [])).toEqual([]);
  });

  const badProjectRoutes = {
    empty: '',
    'with an upper case letter': 'Zebra',
    'with a space': 'two words',
    'with an underscore': 'two_words',
    'with a dot': 'page.html',
    'with a slash': 'one/two',
    'that leaves its folder': '..',
    'named after the file of the parent folder': 'index',
  };
  for (const [kind, route] of Object.entries(badProjectRoutes)) {
    it(`rejects a project route ${kind}`, () => {
      expect(() =>
        listPageAddresses([PROJECT_PAGE], ['fine', route]),
      ).toThrowError(`Invalid or repeated project route "${route}".`);
    });
  }

  it('rejects a repeated project route', () => {
    expect(() =>
      listPageAddresses([PROJECT_PAGE], ['twice', 'other', 'twice']),
    ).toThrowError('Invalid or repeated project route "twice".');
  });

  const unguessablePaths = {
    'with another parameter': 'blog/:id',
    'that matches anything under /pt': 'pt/**',
    'that leaves the output folder': '../outside',
    'with a leading slash': '/about-me',
    'with a trailing slash': 'about-me/',
    'named after the file of the parent folder': 'portfolio/index',
  };
  for (const [kind, path] of Object.entries(unguessablePaths)) {
    it(`rejects a route ${kind}`, () => {
      expect(() => listPageAddresses([{ path }], [])).toThrowError(
        `Cannot guess the addresses of route "${path}".`,
      );
    });
  }

  it('rejects a route without a path', () => {
    expect(() => listPageAddresses([{}], [])).toThrowError(
      'Cannot guess the addresses of route "undefined".',
    );
  });

  it('rejects a route with child routes', () => {
    expect(() =>
      listPageAddresses([{ path: 'blog', children: [{ path: 'a' }] }], []),
    ).toThrowError('Cannot list the addresses nested under route "blog".');
  });

  it('rejects a route that matches anything and has child routes', () => {
    expect(() =>
      listPageAddresses([{ path: '**', children: [] }], []),
    ).toThrowError('Cannot list the addresses nested under route "**".');
  });

  it('rejects a route that loads its child routes later', () => {
    const loadChildren = () => Promise.resolve([]);

    expect(() =>
      listPageAddresses([{ path: 'blog', loadChildren }], []),
    ).toThrowError('Cannot list the addresses nested under route "blog".');
  });

  for (const key of ['children', 'loadChildren']) {
    it(`rejects a route whose ${key} key holds no value`, () => {
      expect(() =>
        listPageAddresses([{ path: 'blog', [key]: undefined }], []),
      ).toThrowError('Cannot list the addresses nested under route "blog".');
    });
  }
});

describe('listPageAddresses, Portuguese addresses', () => {
  it('gives one address to each project of the Portuguese project page', () => {
    const addresses = listPageAddresses(
      [{ path: 'pt' }, { path: 'pt/projects/:route' }],
      ['zebra', 'apple-2'],
    );

    expect(addresses).toEqual([
      '/pt',
      '/pt/projects/zebra',
      '/pt/projects/apple-2',
    ]);
  });

  it('rejects a bad project route under /pt', () => {
    expect(() =>
      listPageAddresses([{ path: 'pt/projects/:route' }], ['Zebra']),
    ).toThrowError('Invalid or repeated project route "Zebra".');
  });

  for (const path of ['pt/blog/:id', 'en/projects/:route']) {
    it(`rejects a route with another parameter, ${path}`, () => {
      expect(() => listPageAddresses([{ path }], [])).toThrowError(
        `Cannot guess the addresses of route "${path}".`,
      );
    });
  }
});

describe('listMissingAddresses', () => {
  const both = (path: string): RouteEntry[] => [
    { path },
    { path: path === '' ? 'pt' : `pt/${path}` },
  ];
  const site = [...both(''), ...both('about'), ...both('projects/:route')];

  it('finds nothing missing when every page has both languages', () => {
    expect(listMissingAddresses(site, ['zebra'])).toEqual([]);
  });

  const oneLanguageOnly = [
    ['an English page', 'blog', '/pt/blog'],
    ['a Portuguese page', 'pt/blog', '/blog'],
  ];
  for (const [kind, path, missing] of oneLanguageOnly) {
    it(`names the address missing for ${kind} without its pair`, () => {
      expect(listMissingAddresses([...site, { path }], ['zebra'])).toEqual([
        missing,
      ]);
    });
  }

  const homeAlone = [
    ['', '/pt'],
    ['pt', '/'],
  ];
  for (const [path, missing] of homeAlone) {
    it(`names ${missing} when the home page has only "${path}"`, () => {
      expect(listMissingAddresses([{ path }], [])).toEqual([missing]);
    });
  }

  it('names every project of a project page that has one language', () => {
    expect(
      listMissingAddresses([{ path: 'projects/:route' }], ['zebra', 'apple-2']),
    ).toEqual(['/pt/projects/zebra', '/pt/projects/apple-2']);
  });

  it('asks for no Portuguese version of a forward', () => {
    const forward = { path: 'old', redirectTo: 'about' };

    expect(listMissingAddresses([...site, forward], ['zebra'])).toEqual([]);
  });

  it('asks for no Portuguese version of the route that matches anything', () => {
    expect(listMissingAddresses([...site, { path: '**' }], ['zebra'])).toEqual(
      [],
    );
  });

  it('rejects a route it cannot list instead of passing it over', () => {
    expect(() => listMissingAddresses([{ path: 'blog/:id' }], [])).toThrowError(
      'Cannot guess the addresses of route "blog/:id".',
    );
  });
});
