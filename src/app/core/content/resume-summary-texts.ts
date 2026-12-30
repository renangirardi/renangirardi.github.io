import type { TranslatedText } from '../utils/translated-text/translated-text';

/**
 * The summary of the Résumé: its texts, as the developer approved them.
 * Plain data, with no markup.
 */
export const RESUME_SUMMARY_TEXTS: {
  heading: TranslatedText;
  paragraph: TranslatedText;
} = {
  heading: { en: 'Summary', 'pt-BR': 'Resumo' },
  paragraph: {
    en: 'Senior fullstack engineer working with Angular, React and Node.js. I have worked with the web since 2010, when I started building sites in WordPress as a marketing analyst, and have been at Dell Technologies since 2020.',
    'pt-BR':
      'Engenheiro fullstack sênior, trabalho com Angular, React e Node.js. Trabalho com web desde 2010, quando comecei a criar sites em WordPress como analista de marketing, e estou na Dell Technologies desde 2020.',
  },
};
