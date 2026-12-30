// The certificates of the `resume-certificates` Brief, written from its
// "Certificates" section and from the addresses at 50fcf49, never read from the
// application.

export type Certificate = readonly [
  name: string,
  issued: string,
  lang: 'en' | 'pt-BR',
  url: string,
];

const ALURA = 'https://cursos.alura.com.br/formalCertificate/';
const alura = (name: string, id: string): Certificate => [
  name,
  'Alura, 2025',
  'pt-BR',
  ALURA + id,
];

export const HIGHLIGHTED: readonly [string, readonly Certificate[]][] = [
  [
    'Angular',
    [
      alura(
        'Angular: gerenciando estado com Signals',
        'aba53a68-23ed-4138-809e-5e63b7df5ffd',
      ),
      alura(
        'Angular: explorando testes de unidade e integração',
        '32278104-252c-4240-b43f-22dc13de19f4',
      ),
      alura(
        'Angular: evoluindo com formulários e roteamento',
        'da4d66d6-5705-484f-89f3-56a0a6025414',
      ),
      alura('Angular: ciclo de vida', '1837de47-b932-4a5e-9fd4-dd4585128655'),
      [
        'Angular & NodeJS - The MEAN Stack Guide',
        'Udemy, 2023',
        'en',
        'https://udemy.com/certificate/UC-fa41100c-3c1f-4731-9245-be90bad561a1/',
      ],
    ],
  ],
  [
    'Node.js',
    [
      alura(
        'Node.js: criando uma API Rest com Express e MongoDB',
        '97827728-e3a5-4efd-bfa7-77c69125674d',
      ),
      alura(
        'Node.js e terminal: dominando o ambiente de desenvolvimento front-end',
        '77e6a762-b31d-414d-8350-af1f6183ec2d',
      ),
      alura(
        'Node.js: testes unitários e de integração',
        '556373ee-2685-4558-b403-a9154fd65795',
      ),
    ],
  ],
  [
    'Nest.js',
    [
      alura(
        'Nest.js: criando uma API Restful',
        '115df3a0-178b-4314-9aa7-70293b3718c6',
      ),
      alura(
        'Nest.js: Persistindo dados com TypeORM e PostgreSQL',
        '42bee455-f2e8-4da2-a37c-49a8d89fea87',
      ),
    ],
  ],
  [
    'Docker',
    [
      alura(
        'Docker: criando e gerenciando containers',
        'b85576a5-7f1d-4e9d-beaf-11a2f9a4cc5d',
      ),
    ],
  ],
];

export const OTHERS: readonly Certificate[] = [
  alura(
    'Typescript: construção de uma API com tipagem segura',
    'd6a748d3-2039-4113-8187-15bea589b026',
  ),
  [
    'Advanced CSS and Sass: Flexbox, Grid, Animations and More!',
    'Udemy, 2023',
    'en',
    'https://udemy.com/certificate/UC-d67dcf2b-7071-4b5d-88a7-1d4532b98005/',
  ],
  [
    'The Complete ChatGPT Web Development Code Along - Javascript',
    'Udemy, 2023',
    'en',
    'https://udemy.com/certificate/UC-97268c34-50fb-4f56-996a-7f9983f1d8cd/',
  ],
  [
    'Leadership: Practical Leadership Skills',
    'Udemy, 2022',
    'en',
    'https://udemy.com/certificate/UC-b0417b87-bc63-4e6a-a1c9-6f9e50f1e4bd/',
  ],
  [
    'Feedback - A arte de dar e receber feedbacks mais efetivos',
    'Udemy, 2022',
    'pt-BR',
    'https://udemy.com/certificate/UC-e6aa54c9-a588-4b70-ae71-06e4faeec063/',
  ],
  [
    'Curso de Extensão - Java',
    'Unisinos, 2022',
    'pt-BR',
    'https://www.unisinos.br/certificados/735478BEDF00AEBA585D03E7C870C64964C54983',
  ],
  [
    'Git Complete: The definitive, step-by-step guide to Git',
    'Udemy, 2022',
    'en',
    'http://ude.my/certificate/UC-d1b5fb0d-2b5e-4b33-a01e-caa44a235d91',
  ],
  [
    'JavaScript Basics for Beginners',
    'Udemy, 2021',
    'en',
    'https://www.udemy.com/certificate/UC-5dd6c58e-325b-438b-aec9-6cc7de1e072a',
  ],
  [
    'Scrum for beginners + Scrum Master Certification Preparation',
    'Udemy, 2021',
    'en',
    'https://www.udemy.com/certificate/UC-232a2955-036b-426b-8d85-5b25811fe687/',
  ],
  [
    'C# Basics for Beginners: Learn C# Fundamentals by Coding',
    'Udemy, 2021',
    'en',
    'https://www.udemy.com/certificate/UC-b0baffbc-f073-4d61-a07b-d5f30dd1a09f/',
  ],
  [
    'Dell Product Design Program',
    'Unisinos, 2021',
    'en',
    'https://www.unisinos.br/certificados/E2F7E781B73C31DEF51E53DC4B1071F78A2064A5',
  ],
  [
    'O Guia Definitivo para Desenvolvimento de Jogos com Unity',
    'Udemy, 2020',
    'pt-BR',
    'https://www.udemy.com/certificate/UC-eb87e28a-3fa4-49fb-9007-aa9b1e24aa74/',
  ],
];

export const SHOWN = HIGHLIGHTED.flatMap(([, certificates]) => certificates);

export const ENGLISH = {
  address: '/resume',
  lang: 'en',
  heading: 'Certificates',
  button: 'See all 23 certificates',
  others: 'Other certificates',
};
export const PORTUGUESE: typeof ENGLISH = {
  address: '/pt/resume',
  lang: 'pt-BR',
  heading: 'Certificados',
  button: 'Ver todos os 23 certificados',
  others: 'Outros certificados',
};
