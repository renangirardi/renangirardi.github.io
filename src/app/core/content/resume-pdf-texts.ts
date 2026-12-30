import type { TranslatedText } from '../utils/translated-text/translated-text';

/**
 * The texts of the résumé PDF and of the buttons that download it, used by the
 * site and by the script that writes the files.
 */
export const RESUME_PDF_TEXTS = {
  homeButton: { en: 'Download résumé', 'pt-BR': 'Baixar currículo' },
  pageButton: {
    en: 'Download résumé (PDF)',
    'pt-BR': 'Baixar currículo (PDF)',
  },
  documentTitle: {
    en: 'Renan Girardi - Résumé',
    'pt-BR': 'Renan Girardi - Currículo',
  },
  /** In `/assets/resume/`. */
  fileName: {
    en: 'Renan-Girardi-Resume.pdf',
    'pt-BR': 'Renan-Girardi-Curriculo.pdf',
  },
  siteAddress: {
    en: 'renangirardi.github.io',
    'pt-BR': 'renangirardi.github.io/pt',
  },
} satisfies Record<string, TranslatedText>;

/** The same address as in the footer of the site. */
export const LINKEDIN_ADDRESS =
  'https://www.linkedin.com/in/renan-girardi-freitas-6603b01a1/';
