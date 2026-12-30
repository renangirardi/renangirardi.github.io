import {
  addressInLanguage,
  addressInOtherLanguage,
  addressOfPart,
  englishAddressOf,
  languageOfAddress,
  otherLanguage,
} from './page-language';

describe('languageOfAddress', () => {
  const portuguese = [
    '/pt',
    '/pt/',
    '/pt/about',
    '/pt/projects/this-site',
    '/pt?lang=en',
    '/pt#top',
    '/pt;a=1',
  ];
  for (const address of portuguese) {
    it(`reads ${address} as Portuguese`, () => {
      expect(languageOfAddress(address)).toBe('pt-BR');
    });
  }

  // The empty address is how the browser's location names the home page.
  const english = [
    '',
    '/',
    '/about',
    '/ptx',
    '/PT',
    '/Pt/about',
    '/pt-br',
    '/pt.html',
    '/projects/pt',
    '/about/pt',
    '/about?lang=pt',
    '/about#/pt',
    '?lang=pt',
    // How the location names "/?pt", a query string on the home page.
    '?pt',
    '//pt',
  ];
  for (const address of english) {
    it(`reads "${address}" as English`, () => {
      expect(languageOfAddress(address)).toBe('en');
    });
  }
});

describe('Addresses in the two languages', () => {
  // English address, Portuguese address.
  const pairs = [
    ['/', '/pt'],
    ['/about', '/pt/about'],
    ['/projects/this-site', '/pt/projects/this-site'],
    ['/projects/pt', '/pt/projects/pt'],
    ['/ptx', '/pt/ptx'],
  ];
  for (const [english, portuguese] of pairs) {
    it(`gives ${english} the Portuguese address ${portuguese}`, () => {
      expect(addressInLanguage(english, 'pt-BR')).toBe(portuguese);
    });

    it(`keeps ${english} as it is in English`, () => {
      expect(addressInLanguage(english, 'en')).toBe(english);
    });

    it(`reads ${portuguese} back as ${english}`, () => {
      expect(englishAddressOf(portuguese)).toBe(english);
    });

    it(`leaves the English address ${english} unchanged when reading it`, () => {
      expect(englishAddressOf(english)).toBe(english);
    });
  }
});

describe('otherLanguage', () => {
  it('is Portuguese for English', () => {
    expect(otherLanguage('en')).toBe('pt-BR');
  });

  it('is English for Portuguese', () => {
    expect(otherLanguage('pt-BR')).toBe('en');
  });
});

describe('addressInOtherLanguage', () => {
  // Address shown, where the other language has it.
  const cases = [
    ['/', '/pt'],
    ['/pt', '/'],
    ['/pt/', '/'],
    ['', '/pt'],
    ['/resume', '/pt/resume'],
    ['/pt/projects/this-site', '/projects/this-site'],
    ['/ptx', '/pt/ptx'],
    ['/pt/pt', '/pt'],
    ['/about?x=1&x=2#top', '/pt/about?x=1&x=2#top'],
    ['/pt?x=1#top', '/?x=1#top'],
    ['/about?x=1&y=2&x=1', '/pt/about?x=1&y=2&x=1'],
    ['/about?lang=pt-BR', '/pt/about?lang=pt-BR'],
    ['/pt/about?lang=', '/about?lang='],
    ['/about?', '/pt/about?'],
    ['/pt/about#', '/about#'],
    ['/about#a?b', '/pt/about#a?b'],
    ['/about?next=/pt//example.com', '/pt/about?next=/pt//example.com'],
    // How the location names the home page with a query string or fragment.
    ['?pt', '/pt?pt'],
    ['#top', '/pt#top'],
  ];
  for (const [address, other] of cases) {
    it(`gives "${address}" the address ${other}`, () => {
      expect(addressInOtherLanguage(address)).toBe(other);
    });
  }

  // Each would leave the site if its slashes were kept.
  const hostile = [
    ['/pt//example.com', '/example.com'],
    ['/pt///example.com', '/example.com'],
    ['/pt/\\example.com', '/example.com'],
    ['/pt/\\/example.com', '/example.com'],
    ['//example.com', '/pt/example.com'],
    ['\\\\example.com', '/pt/example.com'],
    ['/pt//example.com?a=1#b', '/example.com?a=1#b'],
  ];
  for (const [address, other] of hostile) {
    it(`keeps "${address}" on this site, as ${other}`, () => {
      const result = addressInOtherLanguage(address);

      expect(result).toBe(other);
      expect(new URL(result, 'https://site.test/').host).toBe('site.test');
    });
  }
});

describe('addressOfPart', () => {
  const cases = [
    ['/pt/about?x=1&x=2', '/pt/about?x=1&x=2#contact'],
    // The home page, also as the location names it with a query string.
    ['', '/#contact'],
    ['?x=1', '/?x=1#contact'],
    // Two slashes would make a link to another host.
    ['//example.com', '/example.com#contact'],
    ['\\\\example.com', '/example.com#contact'],
  ];
  for (const [address, part] of cases) {
    it(`names the part of "${address}" as ${part}`, () => {
      expect(addressOfPart(address, 'contact')).toBe(part);
    });
  }
});
