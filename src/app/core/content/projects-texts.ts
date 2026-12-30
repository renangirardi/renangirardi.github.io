import type { TranslatedText } from '../utils/translated-text/translated-text';

const viewCode: TranslatedText = { en: 'View code', 'pt-BR': 'Ver código' };

/**
 * The projects section of Home: its texts, as the developer approved them, and
 * the names and tags, which are the same in both languages. `\u2011` is a hyphen
 * that does not break the line.
 */
export const PROJECTS_TEXTS = {
  heading: { en: 'Selected work', 'pt-BR': 'Projetos em destaque' },
  dell: {
    name: 'Dell Technologies',
    paragraph: {
      en: 'I design and build internal tools for test monitoring and management. I also develop A/B tests for Dell’s global e\u2011commerce and act as focal point between development, QA and performance analysis.',
      'pt-BR':
        'Projeto e desenvolvo ferramentas internas de monitoramento e gestão de testes. Também desenvolvo testes A/B para o e\u2011commerce global da Dell, como ponto focal entre desenvolvimento, QA e análise de resultados.',
    },
    tags: ['Angular', 'Node.js', 'Express', 'MongoDB', 'Adobe Target'],
    versions: {
      en: 'Two versions of the same product page, A and B',
      'pt-BR': 'Duas versões da mesma página de produto, A e B',
    },
  },
  guildhall: {
    name: 'Guildhall',
    paragraphs: [
      {
        en: 'A command-line tool that sets up a project for work with AI agents. It installs 11 sets of engineering standards and seven agents, each with its own role.',
        'pt-BR':
          'Uma ferramenta de linha de comando que prepara um projeto para o trabalho com agentes de IA. Ela instala 11 conjuntos de padrões de engenharia e sete agentes, cada um com um papel.',
      },
      {
        en: 'Nothing moves forward until I approve each step, so speed never replaces review.',
        'pt-BR':
          'Nada avança sem a minha aprovação em cada etapa, para que a velocidade nunca substitua a revisão.',
      },
    ],
    tags: ['Node.js', 'CLI', 'Claude Code'],
    agents: [
      { name: 'Herald', role: { en: 'Product', 'pt-BR': 'Produto' } },
      {
        name: 'Loremaster',
        role: { en: 'Architecture', 'pt-BR': 'Arquitetura' },
      },
      { name: 'Artificer', role: { en: 'Code', 'pt-BR': 'Código' } },
      { name: 'Sentinel', role: { en: 'Tests', 'pt-BR': 'Testes' } },
      { name: 'Warden', role: { en: 'Review', 'pt-BR': 'Revisão' } },
      { name: 'Quartermaster', role: { en: 'Deploy', 'pt-BR': 'Publicação' } },
      { name: 'Scribe', role: { en: 'Docs', 'pt-BR': 'Documentação' } },
    ],
    approved: { en: 'Approved', 'pt-BR': 'Aprovado' },
    code: 'https://github.com/renangirardi/guildhall',
    link: viewCode,
  },
  storva: {
    name: 'Storva',
    paragraph: {
      en: 'A gym workout tracker that installs on the phone and works fully offline. I plan workouts, record each set, time my rests and follow my progress. All data stays on the device.',
      'pt-BR':
        'Um app de treinos de academia que se instala no celular e funciona sem internet. Nele eu monto treinos, registro cada série, cronometro descansos e acompanho minha evolução. Os dados ficam só no aparelho.',
    },
    tags: ['Next.js', 'React', 'TypeScript', 'IndexedDB'],
    screen: {
      en: 'Storva workout screen with two of three bench press sets done',
      'pt-BR':
        'Tela de treino do Storva com duas de três séries de supino feitas',
    },
    code: 'https://github.com/renangirardi/storva',
    link: viewCode,
  },
  pantryPlanner: {
    name: 'Pantry Planner',
    paragraph: {
      en: 'An Android app that sorts the shopping list in the order of the store’s aisles.',
      'pt-BR':
        'Um app Android que ordena a lista de compras pelos corredores da loja.',
    },
    shopping: {
      en: 'Shopping list sorted by aisle',
      'pt-BR': 'Lista de compras ordenada por corredor',
    },
    list: {
      en: 'Editing a shopping list',
      'pt-BR': 'Edição de uma lista de compras',
    },
    page: '/projects/pantry-planner',
    link: { en: 'See project', 'pt-BR': 'Ver projeto' },
  },
  stickerStory: {
    name: 'Sticker Story',
    paragraph: {
      en: 'A web app that turns children’s chores into a game. My final degree project, built on my own with Angular and Node.js.',
      'pt-BR':
        'Um app web que transforma as tarefas das crianças em jogo. Meu projeto final da faculdade, feito sozinho com Angular e Node.js.',
    },
    screens: {
      en: 'Sticker Story screens: login, activities and sticker collection',
      'pt-BR':
        'Telas do Sticker Story: login, atividades e coleção de figurinhas',
    },
  },
} satisfies Record<string, unknown>;
