import type { TranslatedText } from '../utils/translated-text/translated-text';

interface ResumeDegree {
  years: string;
  institution: string;
  url: string;
  logo: string;
  course: TranslatedText;
  description: TranslatedText;
  /** A plain string is a tag that is the same in both languages. */
  tags: readonly (TranslatedText | string)[];
}

/**
 * The degrees of the Résumé: their texts, as the developer approved them, in
 * the order shown. Plain data, with no markup.
 */
export const RESUME_EDUCATION_TEXTS: {
  heading: TranslatedText;
  degrees: readonly ResumeDegree[];
} = {
  heading: { en: 'Education', 'pt-BR': 'Formação' },
  degrees: [
    {
      years: '2025 – 2026',
      institution: 'Faculdade de Informática e Administração Paulista (FIAP)',
      url: 'https://www.fiap.com.br/',
      logo: '/assets/images/cv/fiap.png',
      course: {
        en: 'Postgraduate in Fullstack Development',
        'pt-BR': 'Pós-graduação em Desenvolvimento Fullstack',
      },
      description: {
        en: 'Advanced postgraduate program focused on the design, development, and deployment of complete web applications, covering both frontend and backend technologies with modern frameworks and best practices.',
        'pt-BR':
          'Pós-graduação voltada ao projeto, ao desenvolvimento e à publicação de aplicações web completas, com tecnologias de front-end e back-end, frameworks modernos e boas práticas.',
      },
      tags: [
        'TypeScript',
        'React',
        'React Native',
        'Next.js',
        'CI/CD',
        'Node.js',
        'APIs',
        'MFEs',
        { en: 'Software Architecture', 'pt-BR': 'Arquitetura de software' },
      ],
    },
    {
      years: '2020 – 2023',
      institution: 'Universidade do Vale do Rio dos Sinos (Unisinos)',
      url: 'https://www.unisinos.br/',
      logo: '/assets/images/cv/unisinos.png',
      course: {
        en: 'Associate in Systems Analysis and Development',
        'pt-BR': 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
      },
      description: {
        en: 'Technical degree focused on analyzing business requirements, designing systems architecture, and developing software solutions using modern programming languages and tools.',
        'pt-BR':
          'Curso superior de tecnologia voltado à análise de requisitos de negócio, ao projeto da arquitetura de sistemas e ao desenvolvimento de software com linguagens e ferramentas modernas.',
      },
      tags: [
        'Angular',
        'Ionic',
        'MySQL',
        'HTML',
        'CSS',
        'JavaScript',
        { en: 'System Analysis', 'pt-BR': 'Análise de sistemas' },
        { en: 'Database Modeling', 'pt-BR': 'Modelagem de banco de dados' },
        'Git',
      ],
    },
    {
      years: '2008 – 2012',
      institution: 'Universidade Federal do Rio Grande do Sul (UFRGS)',
      url: 'https://www.ufrgs.br/',
      logo: '/assets/images/cv/ufrgs.png',
      course: {
        en: 'Bachelor of Science in Business Administration',
        'pt-BR': 'Bacharelado em Administração',
      },
      description: {
        en: 'Comprehensive undergraduate program in business administration, covering strategic management, marketing, finance, operations, and organizational behavior, with emphasis on decision-making and leadership skills.',
        'pt-BR':
          'Graduação abrangente em administração, com gestão estratégica, marketing, finanças, operações e comportamento organizacional, e ênfase em tomada de decisão e liderança.',
      },
      tags: [
        { en: 'Strategic Planning', 'pt-BR': 'Planejamento estratégico' },
        { en: 'Project Management', 'pt-BR': 'Gestão de projetos' },
        { en: 'Business Analysis', 'pt-BR': 'Análise de negócios' },
        { en: 'Leadership', 'pt-BR': 'Liderança' },
        { en: 'Team Management', 'pt-BR': 'Gestão de equipes' },
        { en: 'Financial Analysis', 'pt-BR': 'Análise financeira' },
        { en: 'Marketing Strategies', 'pt-BR': 'Estratégias de marketing' },
        { en: 'Negotiation', 'pt-BR': 'Negociação' },
        { en: 'Problem Solving', 'pt-BR': 'Resolução de problemas' },
      ],
    },
  ],
};
