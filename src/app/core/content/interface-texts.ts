import type { TranslatedText } from '../utils/translated-text/translated-text';

/** Texts of the menu, footer and tab titles, in both languages. */
export const INTERFACE_TEXTS = {
  menuAbout: { en: 'About', 'pt-BR': 'Sobre' },
  menuResume: { en: 'Résumé', 'pt-BR': 'Currículo' },
  menuProjects: { en: 'Projects', 'pt-BR': 'Projetos' },
  menuContact: { en: 'Contact', 'pt-BR': 'Contato' },
  // These two name the other language, in that language.
  languageLink: { en: 'PT', 'pt-BR': 'EN' },
  languageLinkLabel: {
    en: 'PT: ver em português',
    'pt-BR': 'EN: view in English',
  },
  close: { en: 'Close', 'pt-BR': 'Fechar' },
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
    en: 'Renan Girardi - About',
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
  titleNotFound: {
    en: 'Renan Girardi - Page not found',
    'pt-BR': 'Renan Girardi - Página não encontrada',
  },
} satisfies Record<string, TranslatedText>;
