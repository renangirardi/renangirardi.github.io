// The `resume-pdf` Brief, criterion 1, "What the PDF says". The expected texts
// are written from the approved Briefs, never read from the application.
import { OPENING_TEXTS } from '../../content/opening-texts';
import { RESUME_CERTIFICATES_TEXTS } from '../../content/resume-certificates-texts';
import { RESUME_EDUCATION_TEXTS } from '../../content/resume-education-texts';
import { RESUME_EXPERIENCE_TEXTS } from '../../content/resume-experience-texts';
import {
  LINKEDIN_ADDRESS,
  RESUME_PDF_TEXTS,
} from '../../content/resume-pdf-texts';
import { RESUME_SKILLS_TEXTS } from '../../content/resume-skills-texts';
import { RESUME_SUMMARY_TEXTS } from '../../content/resume-summary-texts';
import type { Language } from '../page-language/page-language';
import * as certificates from '../../../../testing/resume-certificates-expected';
import * as education from '../../../../testing/resume-education-expected';
import * as experience from '../../../../testing/resume-experience-expected';
import {
  buildResumeContent,
  listEmailAddresses,
  listStrings,
  type ResumeSources,
} from './build-resume-content';

const SOURCES: ResumeSources = {
  opening: OPENING_TEXTS,
  summary: RESUME_SUMMARY_TEXTS,
  experience: RESUME_EXPERIENCE_TEXTS,
  skills: RESUME_SKILLS_TEXTS,
  education: RESUME_EDUCATION_TEXTS,
  certificates: RESUME_CERTIFICATES_TEXTS,
  pdf: RESUME_PDF_TEXTS,
  linkedInAddress: LINKEDIN_ADDRESS,
};

const LINKEDIN = 'https://www.linkedin.com/in/renan-girardi-freitas-6603b01a1/';
// The PDF writes the non-breaking hyphen, U+2011, as "-".
const hyphened = (text: string) => text.replaceAll('\u2011', '-');

const ENGLISH = {
  language: 'en' as Language,
  documentTitle: 'Renan Girardi - Résumé',
  title: 'Senior Fullstack Engineer',
  site: 'renangirardi.github.io',
  summary: {
    heading: 'Summary',
    paragraph:
      'Senior fullstack engineer working with Angular, React and Node.js. I have worked with the web since 2010, when I started building sites in WordPress as a marketing analyst, and have been at Dell Technologies since 2020.',
  },
  experience: experience.ENGLISH,
  skills: {
    heading: 'Skills',
    groups: [
      [
        'Front-end',
        'Angular · TypeScript · JavaScript · HTML · CSS · React · Next.js',
      ],
      ['Mobile', 'React Native · Expo'],
      ['Back-end', 'Node.js · Express · MongoDB'],
      [
        'Product and design',
        'Figma · UX research · A/B testing with Adobe Target',
      ],
      ['AI in development', 'Claude Code · Agent orchestration'],
      [
        'Languages',
        'Portuguese (native) · English (advanced) · Spanish (intermediate)',
      ],
    ],
  },
  education: education.ENGLISH,
  certificatesHeading: certificates.ENGLISH.heading,
};

const PORTUGUESE: typeof ENGLISH = {
  language: 'pt-BR',
  documentTitle: 'Renan Girardi - Currículo',
  title: 'Engenheiro fullstack sênior',
  site: 'renangirardi.github.io/pt',
  summary: {
    heading: 'Resumo',
    paragraph:
      'Engenheiro fullstack sênior, trabalho com Angular, React e Node.js. Trabalho com web desde 2010, quando comecei a criar sites em WordPress como analista de marketing, e estou na Dell Technologies desde 2020.',
  },
  experience: experience.PORTUGUESE,
  skills: {
    heading: 'Habilidades',
    groups: [
      ENGLISH.skills.groups[0],
      ENGLISH.skills.groups[1],
      ENGLISH.skills.groups[2],
      [
        'Produto e design',
        'Figma · Pesquisa de UX · Testes A/B com Adobe Target',
      ],
      ['IA no desenvolvimento', 'Claude Code · Orquestração de agentes'],
      [
        'Idiomas',
        'Português (nativo) · Inglês (avançado) · Espanhol (intermediário)',
      ],
    ],
  },
  education: education.PORTUGUESE,
  certificatesHeading: certificates.PORTUGUESE.heading,
};

function expectedContent(expected: typeof ENGLISH) {
  return {
    language: expected.language,
    documentTitle: expected.documentTitle,
    name: 'Renan Girardi',
    title: expected.title,
    links: [
      {
        text: 'linkedin.com/in/renan-girardi-freitas-6603b01a1',
        url: LINKEDIN,
      },
      { text: expected.site, url: `https://${expected.site}` },
    ],
    summary: expected.summary,
    experience: {
      heading: expected.experience.heading,
      jobs: expected.experience.jobs.map((job) => ({
        period: job.period,
        role: `${job.title}, ${job.company}`,
        did: job.did.map(hyphened),
        technologies: job.technologies.join(' · '),
      })),
    },
    skills: {
      heading: expected.skills.heading,
      groups: expected.skills.groups.map(([name, items]) => ({ name, items })),
    },
    education: {
      heading: expected.education.heading,
      degrees: expected.education.degrees.map(({ course }, index) => ({
        years: education.YEARS[index],
        course,
        institution: education.INSTITUTIONS[index][0],
      })),
    },
    certificates: {
      heading: expected.certificatesHeading,
      groups: certificates.HIGHLIGHTED.map(([name, group]) => ({
        name,
        certificates: group.map(([title, issued, lang, url]) => ({
          name: title,
          lang,
          url,
          issued: `, ${issued}`,
        })),
      })),
    },
    pageNumbers: ['Renan Girardi · 1/2', 'Renan Girardi · 2/2'],
  };
}

describe('buildResumeContent', () => {
  for (const expected of [ENGLISH, PORTUGUESE]) {
    const { language } = expected;
    const build = () => buildResumeContent(SOURCES, language);

    it(`says exactly the approved texts and links, in order, in ${language}`, () => {
      expect(build()).toEqual(expectedContent(expected));
    });

    it(`has 6 jobs, 6 skill groups, 3 degrees and 11 certificates in ${language}`, () => {
      const content = build();

      expect([
        content.experience.jobs.length,
        content.skills.groups.length,
        content.education.degrees.length,
        content.certificates.groups.flatMap((group) => group.certificates)
          .length,
      ]).toEqual([6, 6, 3, 11]);
    });

    it(`leaves out the other certificates, and the degrees' descriptions, in ${language}`, () => {
      const said = listStrings(build()).join('\n');
      const leftOut = [
        ...certificates.OTHERS.flatMap(([name, , , url]) => [name, url]),
        ...expected.education.degrees.map((degree) => degree.description),
        'Database Modeling',
        'Modelagem de banco de dados',
        'Cthulhu',
        'assets/',
      ];

      expect(certificates.OTHERS.length).toBe(12);
      expect(leftOut.filter((text) => said.includes(text))).toEqual([]);
    });

    it(`has no U+2011 and no e-mail address in ${language}`, () => {
      const content = build();

      expect(listStrings(content).filter((t) => t.includes('\u2011'))).toEqual(
        [],
      );
      expect(listEmailAddresses(content)).toEqual([]);
    });
  }

  it('turns every U+2011 of a text into a plain hyphen', () => {
    const content = buildResumeContent(
      {
        ...SOURCES,
        summary: {
          heading: { en: 'a\u2011b\u2011c', 'pt-BR': 'd' },
          paragraph: RESUME_SUMMARY_TEXTS.paragraph,
        },
      },
      'en',
    );

    expect(content.summary.heading).toBe('a-b-c');
  });

  it('shows an address without scheme, "www." or final slash, and links to it whole', () => {
    const [link] = buildResumeContent(
      { ...SOURCES, linkedInAddress: 'https://example.com/in/someone' },
      'en',
    ).links;

    expect(link).toEqual({
      text: 'example.com/in/someone',
      url: 'https://example.com/in/someone',
    });
  });
});

describe('listStrings', () => {
  it('gives every string at any depth, in order', () => {
    expect(listStrings({ a: 'x', b: [{ c: 'y' }, ['z']] })).toEqual([
      'x',
      'y',
      'z',
    ]);
  });

  it('gives nothing for numbers, null, undefined or an empty value', () => {
    expect(listStrings([1, true, null, undefined, {}, []])).toEqual([]);
  });
});

describe('listEmailAddresses', () => {
  it('finds an address inside a text or a link, at any depth', () => {
    const value = {
      text: 'Write to someone@example.com today',
      links: [{ url: 'mailto:a@b.co' }],
    };

    expect(listEmailAddresses(value)).toEqual([
      'Write to someone@example.com today',
      'mailto:a@b.co',
    ]);
  });

  it('accepts words about e-mail and an "@" with no name or no host', () => {
    const value = ['email marketing', 'e-mail marketing', '@angular', 'a @ b'];

    expect(listEmailAddresses(value)).toEqual([]);
  });
});
