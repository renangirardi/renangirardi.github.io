import type { TranslatedText } from '../utils/translated-text/translated-text';

interface ResumeSkillGroup {
  name: TranslatedText;
  /** A plain string is an item that is the same in both languages. */
  items: readonly (TranslatedText | string)[];
}

/**
 * The skills section of the Résumé: its texts, as the developer approved them,
 * in the order shown. Plain data, with no markup.
 */
export const RESUME_SKILLS_TEXTS: {
  heading: TranslatedText;
  groups: readonly ResumeSkillGroup[];
} = {
  heading: { en: 'Skills', 'pt-BR': 'Habilidades' },
  groups: [
    {
      name: { en: 'Front-end', 'pt-BR': 'Front-end' },
      items: [
        'Angular',
        'TypeScript',
        'JavaScript',
        'HTML',
        'CSS',
        'React',
        'Next.js',
      ],
    },
    {
      name: { en: 'Mobile', 'pt-BR': 'Mobile' },
      items: ['React Native', 'Expo'],
    },
    {
      name: { en: 'Back-end', 'pt-BR': 'Back-end' },
      items: ['Node.js', 'Express', 'MongoDB'],
    },
    {
      name: { en: 'Product and design', 'pt-BR': 'Produto e design' },
      items: [
        'Figma',
        { en: 'UX research', 'pt-BR': 'Pesquisa de UX' },
        {
          en: 'A/B testing with Adobe Target',
          'pt-BR': 'Testes A/B com Adobe Target',
        },
      ],
    },
    {
      name: { en: 'AI in development', 'pt-BR': 'IA no desenvolvimento' },
      items: [
        'Claude Code',
        { en: 'Agent orchestration', 'pt-BR': 'Orquestração de agentes' },
      ],
    },
    {
      name: { en: 'Languages', 'pt-BR': 'Idiomas' },
      items: [
        { en: 'Portuguese (native)', 'pt-BR': 'Português (nativo)' },
        { en: 'English (advanced)', 'pt-BR': 'Inglês (avançado)' },
        { en: 'Spanish (intermediate)', 'pt-BR': 'Espanhol (intermediário)' },
      ],
    },
  ],
};
