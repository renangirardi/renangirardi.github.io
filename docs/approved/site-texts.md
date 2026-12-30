# Conteúdo e estrutura do novo site

> Cópia dos textos aprovados por Renan em 2026-12-29. Partes internas do documento original ficaram fora.

29 de dez. de 2026 · @Renan

## Mensagem principal

O site apresenta Renan como engenheiro de software fullstack sênior, com base forte em Angular e Node.js, que leva produtos da ideia ao ar e usa agentes de IA no desenvolvimento.

## Mapa do site e idiomas

O site passa a ter cinco tipos de página, cada uma em inglês e português. O inglês fica no endereço principal e o português em `/pt`, com um botão de idioma no topo.

| Página | Conteúdo | Mudança em relação ao site atual |
| --- | --- | --- |
| Início | Apresentação, projetos em destaque, resumo da experiência, contato | Mostra projetos logo após a abertura |
| Projetos | Todos os projetos e o trabalho na Dell | Passa de dois para seis itens |
| Página de projeto | Problema, papel, decisões, resultado, links | Troca o texto corrido por um caso curto |
| Currículo | Experiência, formação, certificados, PDF | Troca as barras de habilidade por tecnologias agrupadas |
| Sobre | História pessoal, interesses e o tema Cthulhu | Texto mais curto |

O contato deixa de ser uma página e aparece no fim de todas, só com o LinkedIn. O e-mail não aparece no site nem no PDF. Os links do GitHub ficam nas páginas dos projetos.

O Cthulhu vira a assinatura visual do site, com um único estilo de ilustração no logo, na abertura e em pequenos detalhes. A foto de Renan aparece já na página inicial.

## Textos da página inicial

| Trecho | English | Português |
| --- | --- | --- |
| Título | Renan Girardi, Senior Fullstack Engineer | Renan Girardi, engenheiro fullstack sênior |
| Abertura | I build web and mobile products end to end, from Angular and React interfaces to Node.js APIs. | Crio produtos web e mobile de ponta a ponta, de interfaces em Angular e React a APIs em Node.js. |
| Apoio | At Dell Technologies since 2020, now as a Senior Software Engineer. | Na Dell Technologies desde 2020, hoje como engenheiro de software sênior. |
| Botões | See projects / Download résumé | Ver projetos / Baixar currículo |
| Como trabalho | I studied business, ran two companies and trained in product design before becoming a software engineer. That helps me connect code to what users and the business need. | Estudei administração, tive duas empresas e passei por design de produto antes de ser engenheiro de software. Isso me ajuda a ligar o código ao que o usuário e o negócio precisam. |
| IA | I build with AI agents as part of my daily work. I plan the work, review the code and answer for the result. | Desenvolvo com agentes de IA no dia a dia. Eu planejo o trabalho, reviso o código e respondo pelo resultado. |
| Contato | Want to talk about work or ideas? Message me on LinkedIn. | Quer falar de trabalho ou trocar ideias? Me escreva no LinkedIn. |

## Projetos

São seis itens: cinco projetos e o trabalho na Dell. A página inicial destaca Dell, Guildhall e Storva, que mostram Angular no trabalho, uso de agentes de IA e um produto no ar.

| Item | Tecnologias | O que pode ser aberto |
| --- | --- | --- |
| Dell Technologies | Angular, Node.js, MongoDB, Adobe Target | Nada, trabalho interno |
| Guildhall | Node.js, agentes no Claude Code | [Código](https://github.com/renangirardi/guildhall) |
| Storva | Next.js, React, TypeScript, IndexedDB | [código](https://github.com/renangirardi/storva) |
| Pantry Planner | React Native, Expo, TypeScript | [Código](https://github.com/renangirardi/pantry-planner-mobile) |
| Sticker Story | Angular, Node.js, MongoDB | Nada por enquanto, repositório privado. Código quando ajeitar e abrir |
| Este site | Angular, TypeScript | [Código](https://github.com/renangirardi/renangirardi.github.io) |

Cada página segue a mesma ordem: problema, papel, o que foi feito, decisão mais difícil, resultado e links. As imagens mostram o produto, sem o editor de código em volta.

### Dell Technologies

- **English:** I design and build internal tools for test monitoring and management with Angular, Node.js, Express and MongoDB. I also develop A/B tests for Dell’s global e-commerce with JavaScript and Adobe Target, and act as focal point between development, QA and performance analysis.
- **Português:** Projeto e desenvolvo ferramentas internas de monitoramento e gestão de testes com Angular, Node.js, Express e MongoDB. Também desenvolvo testes A/B para o e-commerce global da Dell com JavaScript e Adobe Target, como ponto focal entre desenvolvimento, QA e análise de resultados.

Esta página não leva telas nem dados internos da empresa.

### Guildhall

- **English:** A command-line tool that sets up a project for work with AI agents. It installs 11 sets of engineering standards and seven agents, each with its own role: product, architecture, code, tests, review, deploy and docs. The key decision was to require my approval after every agent, so speed never replaces review. I use it on Storva and Pantry Planner.
- **Português:** Uma ferramenta de linha de comando que prepara um projeto para o trabalho com agentes de IA. Ela instala 11 conjuntos de padrões de engenharia e sete agentes, cada um com um papel: produto, arquitetura, código, testes, revisão, publicação e documentação. A decisão central foi exigir minha aprovação depois de cada agente, para que a velocidade nunca substitua a revisão. Uso a ferramenta no Storva e no Pantry Planner.

### Storva

- **English:** A gym workout tracker that installs on the phone and works fully offline. I plan workouts, record each set, time my rests and follow my progress. All data stays on the device, with export and import for backup. The hardest part was making in-app navigation work offline in Next.js, which I solved by caching each page’s data when the app installs.
- **Português:** Um app de treinos de academia que se instala no celular e funciona sem internet. Nele eu monto treinos, registro cada série, cronometro descansos e acompanho minha evolução. Os dados ficam só no aparelho, com exportação e importação para backup. O mais difícil foi fazer a navegação funcionar offline no Next.js, o que resolvi guardando os dados de cada página na instalação do app.

### Pantry Planner

- **English:** An Android app that makes supermarket trips shorter by sorting the shopping list in the order of the store’s aisles. It works offline and has backup and restore. Built with React Native, Expo and TypeScript, and not yet on the Play Store. The hardest part was layering native modals, so that a new item or market can be added without leaving the list.
- **Português:** Um app Android que encurta a ida ao supermercado ao ordenar a lista de compras pelos corredores da loja. Funciona sem internet e tem backup e restauração. Feito com React Native, Expo e TypeScript, ainda não está na Play Store. O mais difícil foi sobrepor modais nativos, para criar um item ou mercado novo sem sair da lista.

### Sticker Story

- **English:** A web app that turns children’s chores into a game. Parents create activities worth coins, and the child spends the coins on stickers for a collection of little animals. It was my final degree project, and I built all of it on my own in 2023: an Angular front end and an API in Node.js, Express and MongoDB, with login and image upload.
- **Português:** Um app web que transforma as tarefas das crianças em jogo. Os pais criam atividades que valem moedas, e a criança troca as moedas por figurinhas de uma coleção de bichinhos. Foi meu projeto final da faculdade, e fiz tudo sozinho em 2023: a interface em Angular e a API em Node.js, Express e MongoDB, com login e envio de imagens.

### Este site

- **English:** My portfolio, built in Angular with its own components instead of a UI library, in English and Portuguese.
- **Português:** Meu portfólio, feito em Angular com componentes próprios em vez de uma biblioteca de interface, em inglês e português.

## Currículo

- **English:** Senior fullstack engineer working with Angular, React and Node.js. I have worked with the web since 2010, when I started building sites in WordPress as a marketing analyst, and have been at Dell Technologies since 2020.
- **Português:** Engenheiro fullstack sênior, trabalho com Angular, React e Node.js. Trabalho com web desde 2010, quando comecei a criar sites em WordPress como analista de marketing, e estou na Dell Technologies desde 2020.

| Período | Cargo | Empresa |
| --- | --- | --- |
| abr 2026 até hoje | Senior Software Engineer | Dell Technologies |
| set 2021 a abr 2026 | Software Engineer | Dell Technologies |
| set 2020 a set 2021 | Digital Product Design Intern | Dell Technologies |
| set 2016 a jul 2020 | Co-founder | Da Vinci Odontologia |
| dez 2013 a jul 2017 | Consultant | CUP Business Consulting |
| mar 2010 a nov 2013 | Marketing Analyst | Decision IT |

A Decision IT não está no site atual e precisa entrar. A descrição destaca a criação e manutenção do site e do blog, que sustenta a data de 2010 no resumo. O cargo de sênior também falta no site atual.

As tecnologias aparecem em grupos, sem porcentagens:

- **Front-end:** Angular, TypeScript, JavaScript, HTML, CSS, React, Next.js
- **Mobile:** React Native, Expo
- **Back-end:** Node.js, Express, MongoDB
- **Produto e design:** Figma, pesquisa de UX, testes A/B com Adobe Target
- **IA no desenvolvimento:** Claude Code, orquestração de agentes

A formação mantém FIAP, Unisinos e UFRGS. Dos 23 certificados, os de Angular, Node.js, Nest.js e Docker ficam em destaque, e os demais abrem em “ver todos”.
