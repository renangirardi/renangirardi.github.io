import type { TranslatedText } from '../utils/translated-text/translated-text';

/** Texts of the menu, footer and tab titles, in both languages. */
export const INTERFACE_TEXTS = {
  menuAbout: { en: 'About me', 'pt-BR': 'Sobre' },
  menuResume: { en: 'Curriculum vitæ', 'pt-BR': 'Currículo' },
  menuProjects: { en: 'Portfolio', 'pt-BR': 'Projetos' },
  menuContact: { en: 'Contact', 'pt-BR': 'Contato' },
  // Names the other language, in that language.
  languageLink: { en: 'Português', 'pt-BR': 'English' },
  footerLine: {
    en: 'Copyright © {year} Renan Girardi. All Rights Reserved.',
    'pt-BR': 'Copyright © {year} Renan Girardi. Todos os direitos reservados.',
  },
  titleHome: {
    en: 'Renan Girardi - Homepage',
    'pt-BR': 'Renan Girardi - Início',
  },
  titleAbout: {
    en: 'Renan Girardi - About Me',
    'pt-BR': 'Renan Girardi - Sobre',
  },
  titleResume: {
    en: 'Renan Girardi - Curriculum vitæ',
    'pt-BR': 'Renan Girardi - Currículo',
  },
  titleProjects: {
    en: 'Renan Girardi - Portfolio',
    'pt-BR': 'Renan Girardi - Projetos',
  },
  titleContact: {
    en: 'Renan Girardi - Contact',
    'pt-BR': 'Renan Girardi - Contato',
  },
} satisfies Record<string, TranslatedText>;
