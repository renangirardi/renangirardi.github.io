import {
  addressInLanguage,
  englishAddressOf,
  languageOfAddress,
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
