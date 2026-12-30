// The degrees of the `resume-certificates` Brief, written from its "Degrees"
// section and never read from the application.

export const INSTITUTIONS = [
  [
    'Faculdade de Informática e Administração Paulista (FIAP)',
    'https://www.fiap.com.br/',
    '/assets/images/cv/fiap.png',
  ],
  [
    'Universidade do Vale do Rio dos Sinos (Unisinos)',
    'https://www.unisinos.br/',
    '/assets/images/cv/unisinos.png',
  ],
  [
    'Universidade Federal do Rio Grande do Sul (UFRGS)',
    'https://www.ufrgs.br/',
    '/assets/images/cv/ufrgs.png',
  ],
] as const;
export const YEARS = ['2025 – 2026', '2020 – 2023', '2008 – 2012'];

export const ENGLISH = {
  address: '/resume',
  lang: 'en',
  heading: 'Education',
  degrees: [
    {
      course: 'Postgraduate in Fullstack Development',
      description:
        'Advanced postgraduate program focused on the design, development, and deployment of complete web applications, covering both frontend and backend technologies with modern frameworks and best practices.',
      tags: [
        'TypeScript',
        'React',
        'React Native',
        'Next.js',
        'CI/CD',
        'Node.js',
        'APIs',
        'MFEs',
        'Software Architecture',
      ],
    },
    {
      course: 'Associate in Systems Analysis and Development',
      description:
        'Technical degree focused on analyzing business requirements, designing systems architecture, and developing software solutions using modern programming languages and tools.',
      tags: [
        'Angular',
        'Ionic',
        'MySQL',
        'HTML',
        'CSS',
        'JavaScript',
        'System Analysis',
        'Database Modeling',
        'Git',
      ],
    },
    {
      course: 'Bachelor of Science in Business Administration',
      description:
        'Comprehensive undergraduate program in business administration, covering strategic management, marketing, finance, operations, and organizational behavior, with emphasis on decision-making and leadership skills.',
      tags: [
        'Strategic Planning',
        'Project Management',
        'Business Analysis',
        'Leadership',
        'Team Management',
        'Financial Analysis',
        'Marketing Strategies',
        'Negotiation',
        'Problem Solving',
      ],
    },
  ],
};
export const PORTUGUESE: typeof ENGLISH = {
  address: '/pt/resume',
  lang: 'pt-BR',
  heading: 'Formação',
  degrees: [
    {
      course: 'Pós-graduação em Desenvolvimento Fullstack',
      description:
        'Pós-graduação voltada ao projeto, ao desenvolvimento e à publicação de aplicações web completas, com tecnologias de front-end e back-end, frameworks modernos e boas práticas.',
      tags: [
        'TypeScript',
        'React',
        'React Native',
        'Next.js',
        'CI/CD',
        'Node.js',
        'APIs',
        'MFEs',
        'Arquitetura de software',
      ],
    },
    {
      course: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
      description:
        'Curso superior de tecnologia voltado à análise de requisitos de negócio, ao projeto da arquitetura de sistemas e ao desenvolvimento de software com linguagens e ferramentas modernas.',
      tags: [
        'Angular',
        'Ionic',
        'MySQL',
        'HTML',
        'CSS',
        'JavaScript',
        'Análise de sistemas',
        'Modelagem de banco de dados',
        'Git',
      ],
    },
    {
      course: 'Bacharelado em Administração',
      description:
        'Graduação abrangente em administração, com gestão estratégica, marketing, finanças, operações e comportamento organizacional, e ênfase em tomada de decisão e liderança.',
      tags: [
        'Planejamento estratégico',
        'Gestão de projetos',
        'Análise de negócios',
        'Liderança',
        'Gestão de equipes',
        'Análise financeira',
        'Estratégias de marketing',
        'Negociação',
        'Resolução de problemas',
      ],
    },
  ],
};
