// The `resume-pdf` Brief, criterion 2, "Files": what the test server serves,
// written by `scripts/write-resume-pdf.mjs` before the tests. The text of the
// pages is compressed and drawn as glyph numbers, so it is not read here.
import { TestBed } from '@angular/core/testing';

import { FooterComponent } from '../../shared/components/footer/footer.component';
import { SHOWN } from '../../../testing/resume-certificates-expected';

const LINKEDIN = 'https://www.linkedin.com/in/renan-girardi-freitas-6603b01a1/';

const FILES = [
  {
    file: 'Renan-Girardi-Resume.pdf',
    lang: 'en',
    site: 'https://renangirardi.github.io',
  },
  {
    file: 'Renan-Girardi-Curriculo.pdf',
    lang: 'pt-BR',
    site: 'https://renangirardi.github.io/pt',
  },
];

// Not `fetch`, which the network guard blocks. One character for each byte.
function served(address: string): Promise<{ status: number; text: string }> {
  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.open('GET', address);
    request.overrideMimeType('text/plain; charset=iso-8859-1');
    request.onload = () =>
      resolve({ status: request.status, text: request.responseText });
    request.onerror = () => reject(new Error(`Cannot read ${address}`));
    request.send();
  });
}

const all = (text: string, pattern: RegExp) =>
  Array.from(text.matchAll(pattern), (match) => match[1]);

describe('The résumé PDF files', () => {
  for (const { file, lang, site } of FILES) {
    const read = () => served(`/assets/resume/${file}`);

    it(`serves ${file} as a PDF`, async () => {
      const { status, text } = await read();

      expect(status).toBe(200);
      expect(text.slice(0, 5)).toBe('%PDF-');
    });

    it(`has two pages in ${file}`, async () => {
      const { text } = await read();

      expect(all(text, /\/Type \/Pages\s+\/Count (\d+)/g)).toEqual(['2']);
      expect(all(text, /\/Type \/(Page)\b/g).length).toBe(2);
    });

    it(`has ${lang} as the document language of ${file}`, async () => {
      const { text } = await read();
      const [catalog] = all(text, /\/Type \/Catalog([\s\S]*?)endobj/g);

      expect(all(catalog, /\/Lang \(([^)]*)\)/g)).toEqual([lang]);
    });

    it(`links only to LinkedIn, the site and the 11 certificates in ${file}`, async () => {
      const { text } = await read();
      // A link that wraps has one annotation for each line.
      const links = [...new Set(all(text, /\/URI \(([^)]*)\)/g))];

      expect(SHOWN.length).toBe(11);
      expect(links).toEqual([
        LINKEDIN,
        site,
        ...SHOWN.map(([, , , url]) => url),
      ]);
    });

    it(`links to the LinkedIn address of the site's footer in ${file}`, async () => {
      const footer = TestBed.createComponent(FooterComponent);
      footer.detectChanges();
      const address = (footer.nativeElement as HTMLElement)
        .querySelector('a')!
        .getAttribute('href');

      const { text } = await read();

      expect(all(text, /\/URI \((https:\/\/www\.linkedin[^)]*)\)/g)).toEqual([
        address!,
      ]);
    });
  }
});
