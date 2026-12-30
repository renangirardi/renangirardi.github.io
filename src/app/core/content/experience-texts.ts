import type { TranslatedText } from '../utils/translated-text/translated-text';

const sameInBoth = (text: string): TranslatedText => ({
  en: text,
  'pt-BR': text,
});

/**
 * The experience section of Home: its texts, as the developer approved them,
 * with the jobs in the order shown. The Résumé has its own data.
 */
export const EXPERIENCE_TEXTS = {
  heading: { en: 'Experience', 'pt-BR': 'Experiência' },
  paragraph: {
    en: 'Working with the web since 2010, when I started building sites in WordPress.',
    'pt-BR':
      'Trabalho com web desde 2010, quando comecei a criar sites em WordPress.',
  },
  jobs: [
    {
      period: { en: '2026 – now', 'pt-BR': '2026 – hoje' },
      job: {
        en: 'Senior Software Engineer',
        'pt-BR': 'Engenheiro de software sênior',
      },
      company: 'Dell Technologies',
    },
    {
      period: sameInBoth('2021 – 2026'),
      job: { en: 'Software Engineer', 'pt-BR': 'Engenheiro de software' },
      company: 'Dell Technologies',
    },
    {
      period: sameInBoth('2020 – 2021'),
      job: {
        en: 'Digital Product Design Intern',
        'pt-BR': 'Estagiário de design de produto digital',
      },
      company: 'Dell Technologies',
    },
    {
      period: sameInBoth('2016 – 2020'),
      job: { en: 'Co-founder', 'pt-BR': 'Cofundador' },
      company: 'Da Vinci Odontologia',
    },
    {
      period: sameInBoth('2013 – 2017'),
      job: { en: 'Consultant', 'pt-BR': 'Consultor' },
      company: 'CUP Business Consulting',
    },
    {
      period: sameInBoth('2010 – 2013'),
      job: { en: 'Marketing Analyst', 'pt-BR': 'Analista de marketing' },
      company: 'Decision IT',
    },
  ],
} satisfies Record<string, unknown>;
