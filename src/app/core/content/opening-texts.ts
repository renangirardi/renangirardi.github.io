import type { TranslatedText } from '../utils/translated-text/translated-text';

/** Texts of the opening of Home, word for word from the approved texts. */
export const OPENING_TEXTS = {
  name: { en: 'Renan Girardi', 'pt-BR': 'Renan Girardi' },
  title: {
    en: 'Senior Fullstack Engineer',
    'pt-BR': 'Engenheiro fullstack sênior',
  },
  paragraph: {
    en: 'I build web and mobile products end to end, from Angular and React interfaces to Node.js APIs. At Dell Technologies since 2020, now as a Senior Software Engineer.',
    'pt-BR':
      'Crio produtos web e mobile de ponta a ponta, de interfaces em Angular e React a APIs em Node.js. Na Dell Technologies desde 2020, hoje como engenheiro de software sênior.',
  },
  projectsButton: { en: 'See projects', 'pt-BR': 'Ver projetos' },
} satisfies Record<string, TranslatedText>;
