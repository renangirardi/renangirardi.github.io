import type { TranslatedText } from '../utils/translated-text/translated-text';

interface ResumeJob {
  period: TranslatedText;
  job: TranslatedText;
  company: string;
  did: readonly TranslatedText[];
  technologies: readonly string[];
}

/**
 * The experience section of the Résumé: its texts, as the developer approved
 * them, with the jobs in the order shown. Plain data, with no markup.
 */
export const RESUME_EXPERIENCE_TEXTS: {
  heading: TranslatedText;
  jobs: readonly ResumeJob[];
} = {
  heading: { en: 'Experience', 'pt-BR': 'Experiência' },
  jobs: [
    {
      period: { en: 'Apr 2026 – now', 'pt-BR': 'abr 2026 – hoje' },
      job: {
        en: 'Senior Software Engineer',
        'pt-BR': 'Engenheiro de software sênior',
      },
      company: 'Dell Technologies',
      did: [
        {
          en: 'Design and build internal tools for test monitoring and management with Angular, Node.js, Express and MongoDB.',
          'pt-BR':
            'Projeto e desenvolvo ferramentas internas de monitoramento e gestão de testes com Angular, Node.js, Express e MongoDB.',
        },
        {
          en: 'Develop A/B tests for Dell’s global e‑commerce with JavaScript and Adobe Target.',
          'pt-BR':
            'Desenvolvo testes A/B para o e‑commerce global da Dell com JavaScript e Adobe Target.',
        },
        {
          en: 'Act as focal point between development, QA and performance analysis.',
          'pt-BR':
            'Sou o ponto focal entre desenvolvimento, QA e análise de resultados.',
        },
      ],
      technologies: [
        'Angular',
        'Node.js',
        'Express',
        'MongoDB',
        'JavaScript',
        'Adobe Target',
      ],
    },
    {
      period: { en: 'Sep 2021 – Apr 2026', 'pt-BR': 'set 2021 – abr 2026' },
      job: { en: 'Software Engineer', 'pt-BR': 'Engenheiro de software' },
      company: 'Dell Technologies',
      did: [
        {
          en: 'Built internal test tools with REST APIs and CI/CD, which increased team productivity and operational visibility.',
          'pt-BR':
            'Desenvolvi ferramentas internas de teste, com APIs REST e CI/CD, que aumentaram a produtividade do time e a visibilidade da operação.',
        },
        {
          en: 'Developed A/B tests for Dell’s global e‑commerce platforms and coordinated development, QA and performance analysis as their focal point.',
          'pt-BR':
            'Desenvolvi testes A/B para as plataformas globais de e‑commerce da Dell e coordenei desenvolvimento, QA e análise de resultados como ponto focal.',
        },
        {
          en: 'Ran UX research, interface design and usability testing for internal platforms.',
          'pt-BR':
            'Fiz pesquisa de UX, design de interface e testes de usabilidade para plataformas internas.',
        },
      ],
      technologies: [
        'Angular',
        'TypeScript',
        'JavaScript',
        'Node.js',
        'Express',
        'MongoDB',
        'Adobe Target',
      ],
    },
    {
      period: { en: 'Sep 2020 – Sep 2021', 'pt-BR': 'set 2020 – set 2021' },
      job: {
        en: 'Digital Product Design Intern',
        'pt-BR': 'Estagiário de design de produto digital',
      },
      company: 'Dell Technologies',
      did: [
        {
          en: 'Developed a WordPress portal for product designers, with learning materials and shared resources.',
          'pt-BR':
            'Desenvolvi um portal em WordPress para designers de produto, com materiais de estudo e recursos compartilhados.',
        },
        {
          en: 'Contributed to front-end projects, email marketing, wireframes and UI/UX documentation.',
          'pt-BR':
            'Contribuí com projetos de front-end, e‑mail marketing, wireframes e documentação de UI/UX.',
        },
        {
          en: 'Received intensive training in UI, UX, agile, prototyping and human-centered design.',
          'pt-BR':
            'Recebi treinamento intensivo em UI, UX, métodos ágeis, prototipação e design centrado no ser humano.',
        },
      ],
      technologies: ['WordPress', 'Figma'],
    },
    {
      period: { en: 'Sep 2016 – Jul 2020', 'pt-BR': 'set 2016 – jul 2020' },
      job: { en: 'Co-founder', 'pt-BR': 'Cofundador' },
      company: 'Da Vinci Odontologia',
      did: [
        {
          en: 'Led the clinic’s management, marketing and client relationships.',
          'pt-BR':
            'Cuidei da gestão da clínica, do marketing e do relacionamento com clientes.',
        },
        {
          en: 'Developed and maintained its website in WordPress, with SEO to improve search rankings.',
          'pt-BR':
            'Desenvolvi e mantive o site em WordPress, com SEO para melhorar a posição nas buscas.',
        },
        {
          en: 'Managed Google Ads campaigns, using metrics and reports to guide decisions.',
          'pt-BR':
            'Gerenciei campanhas no Google Ads, com métricas e relatórios para orientar as decisões.',
        },
      ],
      technologies: ['WordPress', 'Google Ads'],
    },
    {
      period: { en: 'Dec 2013 – Jul 2017', 'pt-BR': 'dez 2013 – jul 2017' },
      job: { en: 'Consultant', 'pt-BR': 'Consultor' },
      company: 'CUP Business Consulting',
      did: [
        {
          en: 'Advised small businesses on marketing, operations and technology.',
          'pt-BR':
            'Prestei consultoria em marketing, operações e tecnologia para pequenas empresas.',
        },
        {
          en: 'Created and maintained client websites and managed their Google Ads campaigns.',
          'pt-BR':
            'Criei e mantive sites de clientes e gerenciei suas campanhas no Google Ads.',
        },
        {
          en: 'Ran workshops and training on digital marketing.',
          'pt-BR': 'Dei workshops e treinamentos de marketing digital.',
        },
      ],
      technologies: ['WordPress', 'Google Ads'],
    },
    {
      period: { en: 'Mar 2010 – Nov 2013', 'pt-BR': 'mar 2010 – nov 2013' },
      job: { en: 'Marketing Analyst', 'pt-BR': 'Analista de marketing' },
      company: 'Decision IT',
      did: [
        {
          en: 'Created and maintained the company’s website and blog in WordPress.',
          'pt-BR': 'Criei e mantive o site e o blog da empresa em WordPress.',
        },
        {
          en: 'Managed social media and created print, digital and video content.',
          'pt-BR':
            'Gerenciei redes sociais e criei conteúdo impresso, digital e em vídeo.',
        },
        {
          en: 'Planned and ran events and promotional campaigns.',
          'pt-BR': 'Planejei e executei eventos e ações promocionais.',
        },
      ],
      technologies: ['WordPress'],
    },
  ],
};
