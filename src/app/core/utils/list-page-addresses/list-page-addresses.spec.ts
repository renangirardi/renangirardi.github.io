import { listPageAddresses, RouteEntry } from './list-page-addresses';

const PROJECT_PAGE: RouteEntry = { path: 'portfolio/portfolio-item/:route' };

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

  it('gives one address to each project of the project page', () => {
    const addresses = listPageAddresses([PROJECT_PAGE], ['zebra', 'apple-2']);

    expect(addresses).toEqual([
      '/portfolio/portfolio-item/zebra',
      '/portfolio/portfolio-item/apple-2',
    ]);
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
    'that matches anything': '**',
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
