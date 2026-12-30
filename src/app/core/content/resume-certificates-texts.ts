import type { Language } from '../utils/page-language/page-language';
import type { TranslatedText } from '../utils/translated-text/translated-text';

interface ResumeCertificate {
  /** As issued, in both languages of the site. */
  name: string;
  issuer: string;
  year: number;
  /** The language of the name. */
  lang: Language;
  url: string;
}

/**
 * The certificates section of the Résumé: its texts, as the developer approved
 * them, in the order shown. Plain data, with no markup.
 */
export const RESUME_CERTIFICATES_TEXTS: {
  heading: TranslatedText;
  /** `{count}` is the number of all the certificates. */
  seeAll: TranslatedText;
  highlighted: readonly {
    name: string;
    certificates: readonly ResumeCertificate[];
  }[];
  others: {
    name: TranslatedText;
    certificates: readonly ResumeCertificate[];
  };
} = {
  heading: { en: 'Certificates', 'pt-BR': 'Certificados' },
  seeAll: {
    en: 'See all {count} certificates',
    'pt-BR': 'Ver todos os {count} certificados',
  },
  highlighted: [
    {
      name: 'Angular',
      certificates: [
        {
          name: 'Angular: gerenciando estado com Signals',
          issuer: 'Alura',
          year: 2025,
          lang: 'pt-BR',
          url: 'https://cursos.alura.com.br/formalCertificate/aba53a68-23ed-4138-809e-5e63b7df5ffd',
        },
        {
          name: 'Angular: explorando testes de unidade e integração',
          issuer: 'Alura',
          year: 2025,
          lang: 'pt-BR',
          url: 'https://cursos.alura.com.br/formalCertificate/32278104-252c-4240-b43f-22dc13de19f4',
        },
        {
          name: 'Angular: evoluindo com formulários e roteamento',
          issuer: 'Alura',
          year: 2025,
          lang: 'pt-BR',
          url: 'https://cursos.alura.com.br/formalCertificate/da4d66d6-5705-484f-89f3-56a0a6025414',
        },
        {
          name: 'Angular: ciclo de vida',
          issuer: 'Alura',
          year: 2025,
          lang: 'pt-BR',
          url: 'https://cursos.alura.com.br/formalCertificate/1837de47-b932-4a5e-9fd4-dd4585128655',
        },
        {
          name: 'Angular & NodeJS - The MEAN Stack Guide',
          issuer: 'Udemy',
          year: 2023,
          lang: 'en',
          url: 'https://udemy.com/certificate/UC-fa41100c-3c1f-4731-9245-be90bad561a1/',
        },
      ],
    },
    {
      name: 'Node.js',
      certificates: [
        {
          name: 'Node.js: criando uma API Rest com Express e MongoDB',
          issuer: 'Alura',
          year: 2025,
          lang: 'pt-BR',
          url: 'https://cursos.alura.com.br/formalCertificate/97827728-e3a5-4efd-bfa7-77c69125674d',
        },
        {
          name: 'Node.js e terminal: dominando o ambiente de desenvolvimento front-end',
          issuer: 'Alura',
          year: 2025,
          lang: 'pt-BR',
          url: 'https://cursos.alura.com.br/formalCertificate/77e6a762-b31d-414d-8350-af1f6183ec2d',
        },
        {
          name: 'Node.js: testes unitários e de integração',
          issuer: 'Alura',
          year: 2025,
          lang: 'pt-BR',
          url: 'https://cursos.alura.com.br/formalCertificate/556373ee-2685-4558-b403-a9154fd65795',
        },
      ],
    },
    {
      name: 'Nest.js',
      certificates: [
        {
          name: 'Nest.js: criando uma API Restful',
          issuer: 'Alura',
          year: 2025,
          lang: 'pt-BR',
          url: 'https://cursos.alura.com.br/formalCertificate/115df3a0-178b-4314-9aa7-70293b3718c6',
        },
        {
          name: 'Nest.js: Persistindo dados com TypeORM e PostgreSQL',
          issuer: 'Alura',
          year: 2025,
          lang: 'pt-BR',
          url: 'https://cursos.alura.com.br/formalCertificate/42bee455-f2e8-4da2-a37c-49a8d89fea87',
        },
      ],
    },
    {
      name: 'Docker',
      certificates: [
        {
          name: 'Docker: criando e gerenciando containers',
          issuer: 'Alura',
          year: 2025,
          lang: 'pt-BR',
          url: 'https://cursos.alura.com.br/formalCertificate/b85576a5-7f1d-4e9d-beaf-11a2f9a4cc5d',
        },
      ],
    },
  ],
  others: {
    name: { en: 'Other certificates', 'pt-BR': 'Outros certificados' },
    certificates: [
      {
        name: 'Typescript: construção de uma API com tipagem segura',
        issuer: 'Alura',
        year: 2025,
        lang: 'pt-BR',
        url: 'https://cursos.alura.com.br/formalCertificate/d6a748d3-2039-4113-8187-15bea589b026',
      },
      {
        name: 'Advanced CSS and Sass: Flexbox, Grid, Animations and More!',
        issuer: 'Udemy',
        year: 2023,
        lang: 'en',
        url: 'https://udemy.com/certificate/UC-d67dcf2b-7071-4b5d-88a7-1d4532b98005/',
      },
      {
        name: 'The Complete ChatGPT Web Development Code Along - Javascript',
        issuer: 'Udemy',
        year: 2023,
        lang: 'en',
        url: 'https://udemy.com/certificate/UC-97268c34-50fb-4f56-996a-7f9983f1d8cd/',
      },
      {
        name: 'Leadership: Practical Leadership Skills',
        issuer: 'Udemy',
        year: 2022,
        lang: 'en',
        url: 'https://udemy.com/certificate/UC-b0417b87-bc63-4e6a-a1c9-6f9e50f1e4bd/',
      },
      {
        name: 'Feedback - A arte de dar e receber feedbacks mais efetivos',
        issuer: 'Udemy',
        year: 2022,
        lang: 'pt-BR',
        url: 'https://udemy.com/certificate/UC-e6aa54c9-a588-4b70-ae71-06e4faeec063/',
      },
      {
        name: 'Curso de Extensão - Java',
        issuer: 'Unisinos',
        year: 2022,
        lang: 'pt-BR',
        url: 'https://www.unisinos.br/certificados/735478BEDF00AEBA585D03E7C870C64964C54983',
      },
      {
        name: 'Git Complete: The definitive, step-by-step guide to Git',
        issuer: 'Udemy',
        year: 2022,
        lang: 'en',
        url: 'http://ude.my/certificate/UC-d1b5fb0d-2b5e-4b33-a01e-caa44a235d91',
      },
      {
        name: 'JavaScript Basics for Beginners',
        issuer: 'Udemy',
        year: 2021,
        lang: 'en',
        url: 'https://www.udemy.com/certificate/UC-5dd6c58e-325b-438b-aec9-6cc7de1e072a',
      },
      {
        name: 'Scrum for beginners + Scrum Master Certification Preparation',
        issuer: 'Udemy',
        year: 2021,
        lang: 'en',
        url: 'https://www.udemy.com/certificate/UC-232a2955-036b-426b-8d85-5b25811fe687/',
      },
      {
        name: 'C# Basics for Beginners: Learn C# Fundamentals by Coding',
        issuer: 'Udemy',
        year: 2021,
        lang: 'en',
        url: 'https://www.udemy.com/certificate/UC-b0baffbc-f073-4d61-a07b-d5f30dd1a09f/',
      },
      {
        name: 'Dell Product Design Program',
        issuer: 'Unisinos',
        year: 2021,
        lang: 'en',
        url: 'https://www.unisinos.br/certificados/E2F7E781B73C31DEF51E53DC4B1071F78A2064A5',
      },
      {
        name: 'O Guia Definitivo para Desenvolvimento de Jogos com Unity',
        issuer: 'Udemy',
        year: 2020,
        lang: 'pt-BR',
        url: 'https://www.udemy.com/certificate/UC-eb87e28a-3fa4-49fb-9007-aa9b1e24aa74/',
      },
    ],
  },
};
