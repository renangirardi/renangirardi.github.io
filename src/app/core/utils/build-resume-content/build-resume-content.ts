// What the résumé PDF says, in the order it says it. No drawing: that is in
// `scripts/`.
import type { OPENING_TEXTS } from '../../content/opening-texts';
import type { RESUME_CERTIFICATES_TEXTS } from '../../content/resume-certificates-texts';
import type { RESUME_EDUCATION_TEXTS } from '../../content/resume-education-texts';
import type { RESUME_EXPERIENCE_TEXTS } from '../../content/resume-experience-texts';
import type { RESUME_PDF_TEXTS } from '../../content/resume-pdf-texts';
import type { RESUME_SKILLS_TEXTS } from '../../content/resume-skills-texts';
import type { RESUME_SUMMARY_TEXTS } from '../../content/resume-summary-texts';
import type { Language } from '../page-language/page-language';
import {
  textIn,
  type TranslatedText,
} from '../translated-text/translated-text';

export interface ResumeSources {
  opening: typeof OPENING_TEXTS;
  summary: typeof RESUME_SUMMARY_TEXTS;
  experience: typeof RESUME_EXPERIENCE_TEXTS;
  skills: typeof RESUME_SKILLS_TEXTS;
  education: typeof RESUME_EDUCATION_TEXTS;
  certificates: typeof RESUME_CERTIFICATES_TEXTS;
  pdf: typeof RESUME_PDF_TEXTS;
  linkedInAddress: string;
}

const PAGES = 2;
const SEPARATOR = ' · ';

// The font of the PDF has no glyph for U+2011, the non-breaking hyphen.
function plain(value: string): string {
  return value.replaceAll('\u2011', '-');
}

type Say = (text: TranslatedText | string) => string;

function headerLinks(sources: ResumeSources, say: Say) {
  const site = say(sources.pdf.siteAddress);
  const linkedIn = sources.linkedInAddress;
  return [
    {
      text: linkedIn.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, ''),
      url: linkedIn,
    },
    { text: site, url: `https://${site}` },
  ];
}

function experienceSection({ experience }: ResumeSources, say: Say) {
  return {
    heading: say(experience.heading),
    jobs: experience.jobs.map((job) => ({
      period: say(job.period),
      role: `${say(job.job)}, ${say(job.company)}`,
      did: job.did.map(say),
      technologies: job.technologies.map(say).join(SEPARATOR),
    })),
  };
}

function skillsSection({ skills }: ResumeSources, say: Say) {
  return {
    heading: say(skills.heading),
    groups: skills.groups.map((group) => ({
      name: say(group.name),
      items: group.items.map(say).join(SEPARATOR),
    })),
  };
}

function educationSection({ education }: ResumeSources, say: Say) {
  return {
    heading: say(education.heading),
    degrees: education.degrees.map((degree) => ({
      years: say(degree.years),
      course: say(degree.course),
      institution: say(degree.institution),
    })),
  };
}

// Only the highlighted certificates. A name stays as issued, in its language.
function certificatesSection({ certificates }: ResumeSources, say: Say) {
  return {
    heading: say(certificates.heading),
    groups: certificates.highlighted.map((group) => ({
      name: say(group.name),
      certificates: group.certificates.map((certificate) => ({
        name: say(certificate.name),
        lang: certificate.lang,
        url: certificate.url,
        issued: say(`, ${certificate.issuer}, ${certificate.year}`),
      })),
    })),
  };
}

export function buildResumeContent(sources: ResumeSources, language: Language) {
  const say: Say = (text) =>
    plain(typeof text === 'string' ? text : textIn(text, language));
  const name = say(sources.opening.name);
  return {
    language,
    documentTitle: say(sources.pdf.documentTitle),
    name,
    title: say(sources.opening.title),
    links: headerLinks(sources, say),
    summary: {
      heading: say(sources.summary.heading),
      paragraph: say(sources.summary.paragraph),
    },
    experience: experienceSection(sources, say),
    skills: skillsSection(sources, say),
    education: educationSection(sources, say),
    certificates: certificatesSection(sources, say),
    pageNumbers: Array.from(
      { length: PAGES },
      (_, page) => `${name}${SEPARATOR}${page + 1}/${PAGES}`,
    ),
  };
}

export type ResumeContent = ReturnType<typeof buildResumeContent>;

/** Every string of a value, at any depth: what a check of the PDF has to read. */
export function listStrings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (typeof value !== 'object' || value === null) return [];
  return Object.values(value).flatMap(listStrings);
}

/** The texts and links that hold an e-mail address (`name@host`). */
export function listEmailAddresses(value: unknown): string[] {
  return listStrings(value).filter((text) => /[^\s@]@[^\s@]/.test(text));
}
