// The texts of the `resume-experience` Brief, written from its "Texts" section and
// never read from the application.

export const ENGLISH = {
  address: '/resume',
  lang: 'en',
  heading: 'Experience',
  jobs: [
    {
      period: 'Apr 2026 – now',
      company: 'Dell Technologies',
      title: 'Senior Software Engineer',
      did: [
        'Design and build internal tools for test monitoring and management with Angular, Node.js, Express and MongoDB.',
        'Develop A/B tests for Dell’s global e‑commerce with JavaScript and Adobe Target.',
        'Act as focal point between development, QA and performance analysis.',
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
      period: 'Sep 2021 – Apr 2026',
      company: 'Dell Technologies',
      title: 'Software Engineer',
      did: [
        'Built internal test tools with REST APIs and CI/CD, which increased team productivity and operational visibility.',
        'Developed A/B tests for Dell’s global e‑commerce platforms and coordinated development, QA and performance analysis as their focal point.',
        'Ran UX research, interface design and usability testing for internal platforms.',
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
      period: 'Sep 2020 – Sep 2021',
      company: 'Dell Technologies',
      title: 'Digital Product Design Intern',
      did: [
        'Developed a WordPress portal for product designers, with learning materials and shared resources.',
        'Contributed to front-end projects, email marketing, wireframes and UI/UX documentation.',
        'Received intensive training in UI, UX, agile, prototyping and human-centered design.',
      ],
      technologies: ['WordPress', 'Figma'],
    },
    {
      period: 'Sep 2016 – Jul 2020',
      company: 'Da Vinci Odontologia',
      title: 'Co-founder',
      did: [
        'Led the clinic’s management, marketing and client relationships.',
        'Developed and maintained its website in WordPress, with SEO to improve search rankings.',
        'Managed Google Ads campaigns, using metrics and reports to guide decisions.',
      ],
      technologies: ['WordPress', 'Google Ads'],
    },
    {
      period: 'Dec 2013 – Jul 2017',
      company: 'CUP Business Consulting',
      title: 'Consultant',
      did: [
        'Advised small businesses on marketing, operations and technology.',
        'Created and maintained client websites and managed their Google Ads campaigns.',
        'Ran workshops and training on digital marketing.',
      ],
      technologies: ['WordPress', 'Google Ads'],
    },
    {
      period: 'Mar 2010 – Nov 2013',
      company: 'Decision IT',
      title: 'Marketing Analyst',
      did: [
        'Created and maintained the company’s website and blog in WordPress.',
        'Managed social media and created print, digital and video content.',
        'Planned and ran events and promotional campaigns.',
      ],
      technologies: ['WordPress'],
    },
  ],
};

export const PORTUGUESE: typeof ENGLISH = {
  address: '/pt/resume',
  lang: 'pt-BR',
  heading: 'Experiência',
  jobs: [
    {
      period: 'abr 2026 – hoje',
      company: 'Dell Technologies',
      title: 'Engenheiro de software sênior',
      did: [
        'Projeto e desenvolvo ferramentas internas de monitoramento e gestão de testes com Angular, Node.js, Express e MongoDB.',
        'Desenvolvo testes A/B para o e‑commerce global da Dell com JavaScript e Adobe Target.',
        'Sou o ponto focal entre desenvolvimento, QA e análise de resultados.',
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
      period: 'set 2021 – abr 2026',
      company: 'Dell Technologies',
      title: 'Engenheiro de software',
      did: [
        'Desenvolvi ferramentas internas de teste, com APIs REST e CI/CD, que aumentaram a produtividade do time e a visibilidade da operação.',
        'Desenvolvi testes A/B para as plataformas globais de e‑commerce da Dell e coordenei desenvolvimento, QA e análise de resultados como ponto focal.',
        'Fiz pesquisa de UX, design de interface e testes de usabilidade para plataformas internas.',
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
      period: 'set 2020 – set 2021',
      company: 'Dell Technologies',
      title: 'Estagiário de design de produto digital',
      did: [
        'Desenvolvi um portal em WordPress para designers de produto, com materiais de estudo e recursos compartilhados.',
        'Contribuí com projetos de front-end, e‑mail marketing, wireframes e documentação de UI/UX.',
        'Recebi treinamento intensivo em UI, UX, métodos ágeis, prototipação e design centrado no ser humano.',
      ],
      technologies: ['WordPress', 'Figma'],
    },
    {
      period: 'set 2016 – jul 2020',
      company: 'Da Vinci Odontologia',
      title: 'Cofundador',
      did: [
        'Cuidei da gestão da clínica, do marketing e do relacionamento com clientes.',
        'Desenvolvi e mantive o site em WordPress, com SEO para melhorar a posição nas buscas.',
        'Gerenciei campanhas no Google Ads, com métricas e relatórios para orientar as decisões.',
      ],
      technologies: ['WordPress', 'Google Ads'],
    },
    {
      period: 'dez 2013 – jul 2017',
      company: 'CUP Business Consulting',
      title: 'Consultor',
      did: [
        'Prestei consultoria em marketing, operações e tecnologia para pequenas empresas.',
        'Criei e mantive sites de clientes e gerenciei suas campanhas no Google Ads.',
        'Dei workshops e treinamentos de marketing digital.',
      ],
      technologies: ['WordPress', 'Google Ads'],
    },
    {
      period: 'mar 2010 – nov 2013',
      company: 'Decision IT',
      title: 'Analista de marketing',
      did: [
        'Criei e mantive o site e o blog da empresa em WordPress.',
        'Gerenciei redes sociais e criei conteúdo impresso, digital e em vídeo.',
        'Planejei e executei eventos e ações promocionais.',
      ],
      technologies: ['WordPress'],
    },
  ],
};

// Every text of the section, in the order shown.
export const allTexts = (page: typeof ENGLISH): string[] => [
  page.heading,
  ...page.jobs.flatMap((job) => [
    job.period,
    job.company,
    job.title,
    ...job.did,
    ...job.technologies,
  ]),
];
