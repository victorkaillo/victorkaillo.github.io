export type Idioma = 'pt' | 'en';

/**
 * Experiência anterior, usada na página inicial (`texto`) e no currículo
 * (`pontos`).
 */
export const experiencia = [
  {
    empresa: 'CI&T',
    periodo: '2025–2026',
    cargo: { pt: 'Engenheiro de software', en: 'Software Engineer' },
    texto: {
      pt: 'Agente de IA com LangChain e LangGraph, RAG com Azure AI Search e microsserviços de consulta dinâmica. Conduzi os padrões de prompt e a avaliação dos modelos. Trabalhei com o AI-DLC, método da AWS em que a IA propõe e a equipe aprova cada etapa.',
      en: 'AI agent with LangChain and LangGraph, RAG on Azure AI Search, and microservices for dynamic queries. I led prompt standards and model evaluation. I worked with AI-DLC, the AWS method in which AI proposes and the team approves each step.',
    },
    pontos: {
      pt: [
        'Desenvolvi ferramentas de um agente de IA com LangChain e LangGraph.',
        'Construí pipelines de RAG com Azure AI Search para o agente consultar documentos.',
        'Projetei e mantive microsserviços de consulta dinâmica com o time de dados.',
        'Conduzi a engenharia de prompt: padrões, prompts modulares e avaliação dos modelos.',
        'Trabalhei com o AI-DLC, método da AWS em que a IA propõe e a equipe aprova cada etapa.',
      ],
      en: [
        'Built tools for an AI agent with LangChain and LangGraph.',
        'Built RAG pipelines on Azure AI Search so the agent could retrieve documents.',
        'Designed and maintained microservices for dynamic queries with the data team.',
        'Led prompt engineering: standards, modular prompts and LLM evaluation.',
        'Worked with AI-DLC, the AWS method in which AI proposes and the team approves each step.',
      ],
    },
  },
  {
    empresa: 'Qipu',
    periodo: '2022–2025',
    cargo: { pt: 'Engenheiro de software', en: 'Software Engineer' },
    texto: {
      pt: 'APIs REST em Django e FastAPI para contabilidade. Automação de notas fiscais e impostos com SOAP e, nas cidades sem API, com robôs em Selenium.',
      en: 'REST APIs in Django and FastAPI for accounting. Automated invoices and tax payments through SOAP and, in cities with no API, through Selenium bots.',
    },
    pontos: {
      pt: [
        'Desenvolvi e mantive APIs REST em Django e FastAPI para uma empresa de contabilidade.',
        'Automatizei a emissão de notas fiscais e o pagamento de impostos, com SOAP e certificados digitais.',
        'Criei robôs em Selenium para atender cidades cuja prefeitura não oferecia API.',
        'Levei serviços críticos para Docker e escrevi testes com Pytest.',
      ],
      en: [
        'Built and maintained REST APIs in Django and FastAPI for an accounting company.',
        'Automated invoice issuing and tax payments through SOAP services and digital certificates.',
        'Created Selenium bots to serve cities whose local government had no API.',
        'Moved critical services to Docker and wrote tests with Pytest.',
      ],
    },
  },
  {
    empresa: 'Kinvo',
    periodo: '2021–2022',
    cargo: { pt: 'Engenheiro de dados', en: 'Data Engineer' },
    texto: {
      pt: 'Pipelines de dados em tempo real com Kafka e Python, microsserviços com Docker na Azure e bancos em SQL Server.',
      en: 'Real-time data pipelines with Kafka and Python, Docker microservices on Azure, and SQL Server databases.',
    },
    pontos: {
      pt: [
        'Construí pipelines de dados em tempo real com Kafka e Python.',
        'Desenvolvi microsserviços em Sanic, FastAPI e Flask, com Docker na Azure.',
        'Implantei um sistema de monitoramento com Python, SQL Server e C#.',
      ],
      en: [
        'Built real-time data pipelines with Kafka and Python.',
        'Developed microservices in Sanic, FastAPI and Flask, with Docker on Azure.',
        'Delivered a monitoring system with Python, SQL Server and C#.',
      ],
    },
  },
  {
    empresa: 'MyVillage',
    periodo: '2019–2021',
    cargo: { pt: 'Desenvolvedor de software', en: 'Software Developer' },
    texto: {
      pt: 'APIs em Python e monitoramento em tempo real do controle de acesso de condomínios, com AWS, Telegraf, InfluxDB e Chronograf.',
      en: 'Python APIs and real-time monitoring of access control in residential condominiums, with AWS, Telegraf, InfluxDB and Chronograf.',
    },
    pontos: {
      pt: [
        'Desenvolvi APIs e novas funções em Python e Docker para gestão de condomínios.',
        'Criei o monitoramento em tempo real de câmeras, leitores de placa e reconhecimento facial, com Telegraf, InfluxDB e Chronograf na AWS.',
      ],
      en: [
        'Built APIs and new features in Python and Docker for condominium management.',
        'Created real-time monitoring of cameras, plate readers and facial recognition devices, with Telegraf, InfluxDB and Chronograf on AWS.',
      ],
    },
  },
  {
    empresa: 'Ford',
    periodo: '2018–2019',
    cargo: { pt: 'Engenheiro de big data', en: 'Big Data Engineer' },
    texto: {
      pt: 'Análise de sensores de veículos conectados e modelos em Python para prever falhas críticas.',
      en: 'Sensor data analysis for connected vehicles and Python models to predict critical failures.',
    },
    pontos: {
      pt: ['Analisei dados de sensores de veículos conectados e desenvolvi modelos em Python para prever falhas críticas.'],
      en: ['Analysed sensor data from connected vehicles and developed Python models to predict critical failures.'],
    },
  },
];

const pt = {
  lang: 'pt-BR',
  outro: { rotulo: 'English', codigo: 'en' },
  nav: { projeto: 'Casos', trabalho: 'Como trabalho', estudos: 'Estudos', contato: 'Contato' },
  titulo: 'Victor Kaillo, engenheiro backend em Python',
  descricao:
    'Engenheiro backend em Python, com IA aplicada. Criador do Ekklesia, plataforma multi-igreja em produção no WhatsApp, na web, na App Store e no Google Play.',
  hero: {
    h1: 'Engenheiro backend em Python, com IA aplicada',
    p: 'Sou Victor Kaillo. Construo plataformas e agentes de IA e os levo à produção, do backend ao app.',
    cta: 'Ver os estudos de caso',
    cv: 'Currículo em PDF',
    alt: 'Tela inicial do app Ekklesia com o devocional do dia e a próxima lição',
    alt2: 'Tela de uma lição do app Ekklesia, com áudio e texto',
  },
  numeros: {
    titulo: 'O Ekklesia em números',
    itens: [
      ['3.300+', 'testes automatizados no backend'],
      ['370+', 'pull requests integrados desde março de 2026'],
      ['13 mil+', 'mensagens entregues'],
      ['590+', 'lições nos cursos da plataforma'],
    ],
    nota: 'Números do Ekklesia, medidos em',
    nota2: '(valores arredondados para baixo).',
  },
  casos: {
    h2: 'Estudos de caso',
    ler: 'Ler o estudo de caso',
    itens: [
      { id: 'ekklesia', tipo: 'Plataforma', nome: 'Ekklesia', texto: 'Acompanhamento de quem chega à igreja, com lições, painel para o pastor, app e pagamentos.', base: 'FastAPI, PostgreSQL, Next.js, Capacitor' },
      { id: 'agent', tipo: 'Agente de IA', nome: 'Agente conversacional', texto: 'Conversa pelo WhatsApp: entende a intenção, busca no material e conduz lições e provas.', base: 'LangGraph, Claude, Voyage AI, FAISS' },
      { id: 'evals', tipo: 'Avaliação de IA', nome: 'Validador do agente', texto: 'Roda 181 casos contra o agente, mostra o que falhou e gera um relatório de qualidade.', base: 'Python, FastAPI, Next.js, Claude' },
      { id: 'quality', tipo: 'Avaliação de IA', nome: 'Qualidade de agentes de IA', texto: 'Plataforma interna que mede as respostas de um agente, com gabarito aprovado ou em conversas reais.', base: 'Python, FastAPI, MongoDB' },
      { id: 'jayro', tipo: 'Site', nome: 'Pr. Jayro Kaillo', texto: 'Site refeito do zero, com os seminários, os livros e o contato do pastor em páginas leves.', base: 'Astro, TypeScript, GitHub Actions' },
    ],
    rotas: [['quero minha lição', 'Lição'], ['qual a agenda da semana?', 'Agenda'], ['to triste mas quero estudar a biblia', 'Conversa']],
    modos: [['Com gabarito', 6, 'medidas'], ['Conversas reais', 4, 'medidas']],
    camadas: [['Roteamento', 121, 'casos: a intenção foi entendida?'], ['Conversa completa', 32, 'casos: o agente inteiro, com banco de dados.'], ['Respostas com fonte', 28, 'casos: a resposta segue o material?']],
  },
  trabalho: {
    h2: 'Como trabalho',
    p: 'No Ekklesia, agentes de IA propõem, escrevem e revisam. Eu escolho o caminho, aprovo o resultado antes do commit e faço o merge.',
    itens: [
      ['Decisão escrita', 'Mudanças importantes começam em uma issue. Quando há mais de um caminho, ficam registradas as opções e o motivo da escolha.'],
      ['Testes', 'No backend, correção de bug ganha teste. A suíte inteira roda em cada pull request dele, com lint, checagem de tipos e migrations.'],
      ['Review', 'Um agente revisor lê a mudança antes do envio, e outro review automático roda no pull request.'],
    ],
  },
  experiencia: { h2: 'Experiência', cv: 'Ver o currículo completo' },
  estudos: {
    h2: 'Estudos de desempenho',
    p: 'Experimentos em Python, medidos em um Apple M2. Cada um mostra o ponto em que a escolha do algoritmo muda o resultado.',
    ver: 'Ver os dados',
    itens: {
      quicksort: {
        titulo: 'Pivô aleatório evita o pior caso do quicksort',
        texto: 'Com 4.000 itens em ordem adversária, o pivô fixo levou 629 ms. O aleatório levou 6,4 ms.',
        eixo: 'Itens', unidade: 'ms', a: 'Pivô fixo', b: 'Pivô aleatório',
      },
      hash: {
        titulo: 'Tabela hash cheia pune a sondagem linear',
        texto: 'Em uma tabela de 10.007 posições com 90% de ocupação, procurar uma chave que não existe custou cinco vezes mais que no hash duplo.',
        eixo: 'Ocupação da tabela', unidade: 'µs', a: 'Sondagem linear', b: 'Hash duplo',
      },
      radix: {
        titulo: 'Counting sort só compensa com chaves curtas',
        texto: 'Com 20 mil itens, empata com o radix em 16 bits. Em 24 bits, levou 865 ms contra 7,6 ms.',
        eixo: 'Bits da chave', unidade: 'ms', a: 'Counting sort', b: 'Radix sort',
      },
    },
  },
  projetos: {
    h2: 'Outros projetos',
    itens: [
      { nome: 'Livraria Kaillo', texto: 'Loja de livros em Next.js, com entrega pelos Correios ou retirada na igreja.', url: 'https://livraria.ekklesiaai.com', estado: 'No ar' },
      { nome: 'Plataforma de cursos', texto: 'Venda de cursos com lições, áudio e um assistente treinado no material.', url: '', estado: 'Em construção' },
    ],
  },
  contato: {
    h2: 'Vamos conversar',
    email: 'Enviar e-mail',
  },
};

type Textos = typeof pt;

const en: Textos = {
  lang: 'en',
  outro: { rotulo: 'Português', codigo: 'pt' },
  nav: { projeto: 'Case studies', trabalho: 'How I work', estudos: 'Studies', contato: 'Contact' },
  titulo: 'Victor Kaillo, Python backend engineer',
  descricao:
    'Python backend engineer working with applied AI. Creator of Ekklesia, a multi-tenant platform running on WhatsApp, the web, the App Store and Google Play.',
  hero: {
    h1: 'Python backend engineer working with applied AI',
    p: "I'm Victor Kaillo. I build platforms and AI agents and take them to production, from backend to app.",
    cta: 'See the case studies',
    cv: 'Résumé in PDF',
    alt: 'Ekklesia app home screen with the daily devotional and the next lesson',
    alt2: 'A lesson in the Ekklesia app, with audio and text',
  },
  numeros: {
    titulo: 'Ekklesia in numbers',
    itens: [
      ['3,300+', 'automated backend tests'],
      ['370+', 'pull requests merged since March 2026'],
      ['13,000+', 'messages delivered'],
      ['590+', 'lessons in the platform’s courses'],
    ],
    nota: 'Ekklesia figures, measured on',
    nota2: '(figures rounded down).',
  },
  casos: {
    h2: 'Case studies',
    ler: 'Read the case study',
    itens: [
      { id: 'ekklesia', tipo: 'Platform', nome: 'Ekklesia', texto: 'Follow-up for people who are new to a church, with lessons, a dashboard for the pastor, an app and payments.', base: 'FastAPI, PostgreSQL, Next.js, Capacitor' },
      { id: 'agent', tipo: 'AI agent', nome: 'Conversational agent', texto: 'Talks to people on WhatsApp: works out the intent, searches the material and runs lessons and exams.', base: 'LangGraph, Claude, Voyage AI, FAISS' },
      { id: 'evals', tipo: 'AI evaluation', nome: 'Agent evaluator', texto: 'Runs 181 cases against the agent, shows what failed and writes a quality report.', base: 'Python, FastAPI, Next.js, Claude' },
      { id: 'quality', tipo: 'AI evaluation', nome: 'AI agent quality', texto: 'An internal platform that measures an agent’s answers, against an approved reference set or in real conversations.', base: 'Python, FastAPI, MongoDB' },
      { id: 'jayro', tipo: 'Website', nome: 'Pastor Jayro Kaillo', texto: 'A site rebuilt from scratch, with the pastor’s seminars, books and contact in light pages.', base: 'Astro, TypeScript, GitHub Actions' },
    ],
    rotas: [['I want my lesson', 'Lesson'], ['what’s on this week?', 'Schedule'], ['im sad but i want to study the bible', 'Conversation']],
    modos: [['With a reference set', 6, 'measures'], ['Real conversations', 4, 'measures']],
    camadas: [['Routing', 121, 'cases: was the intent understood?'], ['Full conversation', 32, 'cases: the whole agent, with its database.'], ['Answers from the material', 28, 'cases: does the answer follow the source?']],
  },
  trabalho: {
    h2: 'How I work',
    p: 'On Ekklesia, AI agents propose, write and review. I choose the direction, approve the result before it is committed and do the merge.',
    itens: [
      ['Written decisions', 'Important changes start as an issue. When there is more than one way to go, it records the options and the reason for the choice.'],
      ['Tests', 'On the backend, bug fixes get a test. The whole suite runs on every pull request there, with linting, type checks and migrations.'],
      ['Review', 'A reviewer agent reads the change before it is pushed, and a second automated review runs on the pull request.'],
    ],
  },
  experiencia: { h2: 'Experience', cv: 'See the full résumé' },
  estudos: {
    h2: 'Performance studies',
    p: 'Python experiments measured on an Apple M2. Each one shows the point where the choice of algorithm changes the outcome.',
    ver: 'See the data',
    itens: {
      quicksort: {
        titulo: "A random pivot avoids quicksort's worst case",
        texto: 'On 4,000 items in adversarial order, the fixed pivot took 629 ms. The random pivot took 6.4 ms.',
        eixo: 'Items', unidade: 'ms', a: 'Fixed pivot', b: 'Random pivot',
      },
      hash: {
        titulo: 'A full hash table punishes linear probing',
        texto: 'In a table with 10,007 slots at 90% load, looking up a missing key cost five times more than with double hashing.',
        eixo: 'Load factor', unidade: 'µs', a: 'Linear probing', b: 'Double hashing',
      },
      radix: {
        titulo: 'Counting sort only pays off with short keys',
        texto: 'On 20,000 items, it ties with radix sort at 16 bits. At 24 bits it took 865 ms against 7.6 ms.',
        eixo: 'Key size in bits', unidade: 'ms', a: 'Counting sort', b: 'Radix sort',
      },
    },
  },
  projetos: {
    h2: 'Other projects',
    itens: [
      { nome: 'Livraria Kaillo', texto: 'A bookshop in Next.js, with postal delivery or pickup at the church.', url: 'https://livraria.ekklesiaai.com', estado: 'Live' },
      { nome: 'Course platform', texto: 'Course sales with lessons, audio and an assistant trained on the material.', url: '', estado: 'In progress' },
    ],
  },
  contato: {
    h2: "Let's talk",
    email: 'Send an email',
  },
};

export const textos: Record<Idioma, Textos> = { pt, en };

const casoPt = {
  titulo: 'Ekklesia, estudo de caso',
  descricao: 'Como construí o Ekklesia: arquitetura, decisões difíceis e números de uma plataforma multi-igreja com IA no WhatsApp.',
  voltar: 'Início',
  h1: 'Ekklesia: o acompanhamento da igreja, no WhatsApp',
  intro: 'Plataforma que entrega lições, tira dúvidas e mostra ao pastor quem precisa de atenção. Respondo pelo produto e pela engenharia.',
  fatos: [
    ['Papel', 'Fundador e engenheiro'],
    ['Início', 'Março de 2026'],
    ['Situação', 'Em produção'],
    ['Onde', 'WhatsApp, web, iOS e Android'],
  ],
  problema: {
    h2: 'O problema',
    p: [
      'Quando alguém chega à igreja, o acompanhamento costuma depender da memória e do tempo de poucas pessoas. Sem registro, ninguém percebe quem parou.',
      'Pedir que todos instalem um app novo também não resolve. Por isso o Ekklesia começou no WhatsApp, onde as pessoas já estavam. O app e o painel vieram depois.',
    ],
  },
  arquitetura: {
    h2: 'A arquitetura',
    p: 'Um backend só atende todos os canais. Os serviços externos ficam nas bordas.',
    colunas: [
      ['Canais', ['WhatsApp Cloud API', 'App iOS e Android', 'Painel e portal web']],
      ['Backend em FastAPI', ['Webhooks e API', 'Agente em LangGraph', 'Regras de cobrança e acesso', 'Rotinas agendadas']],
      ['Dados', ['PostgreSQL', 'Redis', 'Índice FAISS', 'Cloudflare R2']],
      ['Serviços', ['Claude e GPT', 'Voyage AI', 'Stripe e Mercado Pago', 'RevenueCat']],
    ],
  },
  decisoes: {
    h2: 'Decisões difíceis',
    problema: 'Problema',
    escolha: 'Escolha',
    itens: [
      ['Muitas igrejas, dados separados', 'Cada igreja só pode ver os próprios dados, sem que a plataforma precise de um banco por cliente.', 'O número de WhatsApp que recebe a mensagem, ou o login no app, identifica a igreja, e as consultas filtram por ela. As credenciais de cada uma ficam cifradas no banco.'],
      ['O limite de conversas do WhatsApp', 'O WhatsApp limita quantas conversas um número pode iniciar por dia, e o mesmo número atende públicos diferentes.', 'Um teto diário para os envios das igrejas deixa o resto do limite livre para os alunos do portal, com aviso antes de chegar perto.'],
      ['Cartão, Pix e lojas ao mesmo tempo', 'A mesma pessoa pode pagar por caminhos diferentes, e o servidor não consegue estornar uma compra feita na Apple ou no Google.', 'Na assinatura do aluno, se o cartão e o Pix forem pagos, o segundo é estornado automaticamente. O acesso acompanha a situação do pagamento em cada meio.'],
    ],
  },
  ia: {
    h2: 'Onde a IA entra',
    itens: [
      ['No atendimento', 'O agente encaminha cada mensagem para um fluxo próprio, como lição, prova ou agenda. As perguntas abertas são respondidas com trechos do material dos cursos.'],
      ['No conteúdo', 'As lições viram áudio com vozes sintéticas. A transcrição do áudio é comparada ao roteiro antes de publicar. Já são 140 áudios publicados.'],
      ['Na engenharia', 'Uso agentes para escrever e revisar código. Testes automatizados e review fazem parte do processo, e nada entra sem a minha aprovação.'],
    ],
  },
  telas: {
    h2: 'As telas',
    legenda: 'Dados fictícios.',
    alts: ['Trilha de lições no app', 'Lição com áudio no app', 'Painel com o andamento dos membros'],
  },
  resultado: {
    h2: 'Onde está hoje',
    p: 'O Ekklesia está em produção e atende igrejas pelo WhatsApp, com painel na web e app na App Store e no Google Play.',
    site: 'Conhecer o Ekklesia',
    lojas: ['Ver na App Store', 'Ver no Google Play'],
  },
};

type Caso = typeof casoPt;

const casoEn: Caso = {
  titulo: 'Ekklesia, case study',
  descricao: 'How I built Ekklesia: architecture, hard decisions and numbers from a multi-tenant platform with AI on WhatsApp.',
  voltar: 'Home',
  h1: 'Ekklesia: church follow‑up, on WhatsApp',
  intro: 'A platform that delivers lessons, answers questions and shows pastors who needs attention. I lead product and engineering.',
  fatos: [
    ['Role', 'Founder and engineer'],
    ['Started', 'March 2026'],
    ['Status', 'In production'],
    ['Where', 'WhatsApp, web, iOS and Android'],
  ],
  problema: {
    h2: 'The problem',
    p: [
      'When someone new comes to a church, follow-up tends to depend on the memory and time of a few people. With no record, nobody notices who has stopped.',
      'Asking everyone to install a new app does not solve it either. So Ekklesia started on WhatsApp, where people already were. The app and the dashboard came later.',
    ],
  },
  arquitetura: {
    h2: 'The architecture',
    p: 'A single backend serves every channel. External services stay at the edges.',
    colunas: [
      ['Channels', ['WhatsApp Cloud API', 'iOS and Android app', 'Web dashboard and portal']],
      ['FastAPI backend', ['Webhooks and API', 'LangGraph agent', 'Billing and access rules', 'Scheduled jobs']],
      ['Data', ['PostgreSQL', 'Redis', 'FAISS index', 'Cloudflare R2']],
      ['Services', ['Claude and GPT', 'Voyage AI', 'Stripe and Mercado Pago', 'RevenueCat']],
    ],
  },
  decisoes: {
    h2: 'Hard decisions',
    problema: 'Problem',
    escolha: 'Choice',
    itens: [
      ['Many churches, separate data', 'Each church may only see its own data, without the platform needing one database per customer.', 'The WhatsApp number that receives a message, or the app login, identifies the church, and queries filter by it. Each church’s credentials are encrypted in the database.'],
      ['The WhatsApp conversation limit', 'WhatsApp limits how many conversations a number can start each day, and the same number serves different audiences.', 'A daily cap on messages sent for churches keeps the rest of the limit free for the portal’s students, with a warning before it gets close.'],
      ['Card, Pix and app stores at once', 'The same person can pay in different ways, and the server cannot refund a purchase made through Apple or Google.', 'On student subscriptions, if both card and Pix are paid, the second one is refunded automatically. Access follows the payment status of each method.'],
    ],
  },
  ia: {
    h2: 'Where AI comes in',
    itens: [
      ['Answering people', 'The agent routes each message to its own flow, such as a lesson, an exam or the schedule. Open questions are answered with passages from the course material.'],
      ['Making content', 'Lessons become audio with synthetic voices. The audio transcript is compared with the script before publishing. 140 audio files have been published.'],
      ['Engineering', 'I use agents to write and review code. Automated tests and review are part of the process, and nothing lands without my approval.'],
    ],
  },
  telas: {
    h2: 'The screens',
    legenda: 'Interface in Portuguese. Fictional data.',
    alts: ['Lesson path in the app', 'Lesson with audio in the app', "Dashboard with members' progress"],
  },
  resultado: {
    h2: 'Where it stands',
    p: 'Ekklesia is in production and serves churches on WhatsApp, with a web dashboard and an app on the App Store and Google Play.',
    site: 'Visit Ekklesia (in Portuguese)',
    lojas: ['View on the App Store', 'View on Google Play'],
  },
};

export const casos: Record<Idioma, Caso> = { pt: casoPt, en: casoEn };
