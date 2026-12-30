// The `resume-pdf` Brief, criterion 3, "Buttons". The texts and addresses are
// written from the Brief, never read from the application.
import { mountApp } from '../../../../testing/mount-app';
import { restoreDocument } from '../../../../testing/restore-document';

const english = (address: string, text: string) => ({
  address,
  text,
  href: 'assets/resume/Renan-Girardi-Resume.pdf',
});
const portuguese = (address: string, text: string) => ({
  address,
  text,
  href: 'assets/resume/Renan-Girardi-Curriculo.pdf',
});

const HOME = english('/', 'Download résumé');
const HOME_PT = portuguese('/pt', 'Baixar currículo');
const RESUME = english('/resume', 'Download résumé (PDF)');
const RESUME_PT = portuguese('/pt/resume', 'Baixar currículo (PDF)');

describe('The résumé download on the site', () => {
  restoreDocument();
  const site = mountApp();

  const links = () =>
    Array.from(site.app.querySelectorAll<HTMLAnchorElement>('a[download]'));
  const expectDownload = ({ text, href }: typeof HOME) => {
    expect(
      links().map((a) => [
        a.textContent!.trim(),
        a.getAttribute('href'),
        a.getAttribute('download'),
      ]),
    ).toEqual([[text, href, '']]);
  };

  for (const expected of [HOME, HOME_PT, RESUME, RESUME_PT]) {
    const { address } = expected;

    it(`has one link with "${expected.text}" to its file when ${address} is opened directly`, async () => {
      await site.open(address);

      expectDownload(expected);
    });

    it(`is one Tab stop, a native link with no language of its own, at ${address}`, async () => {
      await site.open(address);
      const host = site.app.querySelector('app-resume-download')!;
      const stops = Array.from(host.querySelectorAll<HTMLElement>('*')).filter(
        (element) => element.tabIndex >= 0,
      );

      expect(host.hasAttribute('tabindex')).toBeFalse();
      expect(stops).toEqual(links());
      expect(host.matches('[lang]')).toBeFalse();
      expect(host.querySelector('[lang], [role]')).toBeNull();
    });

    it(`has no fade-in, animation or transition at ${address}`, async () => {
      await site.open(address);
      const link = links()[0];
      const around: Element[] = [link];
      while (around[0] !== site.app) around.unshift(around[0].parentElement!);

      expect(link.closest('.fade-in, .element, [appFadeIn]')).toBeNull();
      expect(
        around
          .map((element) => getComputedStyle(element))
          .filter(
            (style) =>
              style.animationName !== 'none' ||
              style.transitionDuration !== '0s',
          ),
      ).toEqual([]);
    });
  }

  for (const [from, to] of [
    [HOME, HOME_PT],
    [HOME_PT, HOME],
    [RESUME, RESUME_PT],
    [RESUME_PT, RESUME],
  ]) {
    it(`changes text and file from ${from.address} to ${to.address} without a reload`, async () => {
      await site.open(from.address);
      expectDownload(from);

      await site.open(to.address);

      expectDownload(to);
    });
  }

  for (const [address, projects] of [
    ['/', 'See projects'],
    ['/pt', 'Ver projetos'],
  ]) {
    it(`comes right after "${projects}" at ${address}`, async () => {
      await site.open(address);

      const before = links()[0].closest(
        'app-resume-download',
      )!.previousElementSibling;

      expect(before?.textContent!.trim()).toBe(projects);
    });
  }
});
