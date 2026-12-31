import type { TranslatedText } from '../utils/translated-text/translated-text';

/** Texts of the not-found page, in both languages. */
export const NOT_FOUND_TEXTS = {
  heading: { en: 'Page not found', 'pt-BR': 'Página não encontrada' },
  paragraph: {
    en: 'This address doesn’t exist, or the page has moved.',
    'pt-BR': 'Este endereço não existe ou a página mudou de lugar.',
  },
  homeLink: { en: 'Go to the home page', 'pt-BR': 'Ir para o início' },
  projectsLink: { en: 'See projects', 'pt-BR': 'Ver projetos' },
} satisfies Record<string, TranslatedText>;
