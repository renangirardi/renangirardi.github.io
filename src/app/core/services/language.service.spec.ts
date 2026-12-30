import { Location } from '@angular/common';
import { TestBed } from '@angular/core/testing';

import { LanguageService } from './language.service';
import { restoreDocument } from '../../../testing/restore-document';

describe('LanguageService', () => {
  let location: Location;

  restoreDocument();

  beforeEach(() => {
    location = TestBed.inject(Location);
  });

  function serviceAt(address: string): LanguageService {
    location.go(address);
    return TestBed.inject(LanguageService);
  }

  // Address, its language, and where "/about" is in that language.
  const cases = [
    ['/', 'en', '/about'],
    ['/pt', 'pt-BR', '/pt/about'],
    ['/pt/projects/this-site', 'pt-BR', '/pt/about'],
    ['/ptx', 'en', '/about'],
  ];
  for (const [address, language, about] of cases) {
    it(`gives ${language} and ${about} at ${address}`, () => {
      const service = serviceAt(address);

      expect(service.current).toBe(language as 'en' | 'pt-BR');
      expect(service.address('/about')).toBe(about);
      expect(document.documentElement.lang).toBe(language);
    });
  }

  it('follows an address that changes after it was created', () => {
    const service = serviceAt('/about');

    location.go('/pt/about');

    expect(service.address('/')).toBe('/pt');
    expect(document.documentElement.lang).toBe('pt-BR');
  });
});
