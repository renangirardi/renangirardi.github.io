import type { TranslatedText } from '../utils/translated-text/translated-text';

/** Texts of the menu, footer and tab titles, in both languages. */
export const INTERFACE_TEXTS = {
  menuAbout: { en: 'About me', 'pt-BR': 'Sobre' },
  menuResume: { en: 'Curriculum vitæ', 'pt-BR': 'Currículo' },
  menuProjects: { en: 'Portfolio', 'pt-BR': 'Projetos' },
  menuContact: { en: 'Contact', 'pt-BR': 'Contato' },
  // Names the other language, in that language.
  languageLink: { en: 'Português', 'pt-BR': 'English' },
  contactHeading: {
    en: 'Want to talk about work or ideas?',
    'pt-BR': 'Quer falar de trabalho ou trocar ideias?',
  },
  contactLink: {
    en: 'Message me on LinkedIn',
    'pt-BR': 'Me escreva no LinkedIn',
  },
  footerLine: {
    en: '© {year} Renan Girardi. Porto Alegre, Brazil.',
    'pt-BR': '© {year} Renan Girardi. Porto Alegre, Brasil.',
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
} satisfies Record<string, TranslatedText>;
