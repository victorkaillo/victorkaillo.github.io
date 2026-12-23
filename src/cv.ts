import type { Idioma } from './textos';

const pt = {
  titulo: 'Currículo de Victor Kaillo, engenheiro backend em Python',
  descricao: 'Currículo de Victor Kaillo: backend em Python, APIs, dados e IA aplicada.',
  voltar: 'Voltar ao site',
  baixar: 'Baixar em PDF',
  cargo: 'Engenheiro backend em Python, com IA aplicada',
  local: 'Brasil, remoto',
  resumo:
    'Engenheiro de software com experiência em APIs, integrações, dados e agentes de IA. Criei e opero o Ekklesia, uma plataforma multi-igreja em produção no WhatsApp, na web e nas lojas de aplicativos.',
  experiencia: 'Experiência',
  ekklesia: {
    cargo: 'Fundador e engenheiro de software',
    periodo: '2026–atual',
    pontos: [
      'Construí do zero o backend em FastAPI, PostgreSQL e Redis, o painel em Next.js e o app para iOS e Android com Capacitor.',
      'Criei o agente de WhatsApp com LangGraph, Claude e RAG, com um segundo provedor de reserva.',
      'Criei o validador do agente: 181 casos de roteamento, conversa e RAG, com relatório de qualidade escrito por IA.',
      'Integrei cartão, Pix, boleto e compras na App Store e no Google Play, com estorno automático quando o aluno paga no cartão e no Pix.',
      'Mantenho mais de 3.300 testes no backend, com lint, tipos e migrations no CI de cada pull request do backend.',
    ],
  },
  competencias: 'Competências',
  grupos: [
    ['Backend', 'Python, FastAPI, Django, Flask, Sanic, SQLAlchemy, REST, SOAP, Pytest'],
    ['IA', 'LangGraph, LangChain, RAG, Azure AI Search, Claude, avaliação de LLMs'],
    ['Dados', 'PostgreSQL, SQL Server, Redis, Kafka, Pandas, InfluxDB'],
    ['Infraestrutura', 'Docker, GitHub Actions, Azure, AWS, Railway, Linux'],
    ['Também uso', 'TypeScript, Next.js, Capacitor, Selenium, C#'],
  ],
  formacao: 'Formação',
  cursos: [
    ['Engenharia de Computação', 'UFRN', '2022'],
    ['Bacharelado em Ciências e Tecnologia', 'UFRN', '2018'],
  ],
  idiomas: 'Idiomas',
  linguas: 'Português nativo. Inglês profissional (Duolingo 107, 2026).',
};

type Cv = typeof pt;

const en: Cv = {
  titulo: 'Victor Kaillo résumé, Python backend engineer',
  descricao: 'Résumé of Victor Kaillo: Python backend, APIs, data and applied AI.',
  voltar: 'Back to the site',
  baixar: 'Download as PDF',
  cargo: 'Python backend engineer working with applied AI',
  local: 'Brazil, remote',
  resumo:
    'Software engineer with experience in APIs, integrations, data and AI agents. I built and run Ekklesia, a multi-tenant platform for churches, in production on WhatsApp, the web and the app stores.',
  experiencia: 'Experience',
  ekklesia: {
    cargo: 'Founder and Software Engineer',
    periodo: '2026–present',
    pontos: [
      'Built the whole product from scratch: a FastAPI, PostgreSQL and Redis backend, a Next.js dashboard, and an iOS and Android app with Capacitor.',
      'Created the WhatsApp agent with LangGraph, Claude and RAG, with a second provider as fallback.',
      'Created the agent evaluator: 181 routing, conversation and RAG cases, with an AI-written quality report.',
      'Integrated card, Pix, boleto, App Store and Google Play payments, with automatic refunds when a student pays by both card and Pix.',
      'Maintain over 3,300 backend tests, with linting, type checks and migrations in CI for every backend pull request.',
    ],
  },
  competencias: 'Skills',
  grupos: [
    ['Backend', 'Python, FastAPI, Django, Flask, Sanic, SQLAlchemy, REST, SOAP, Pytest'],
    ['AI', 'LangGraph, LangChain, RAG, Azure AI Search, Claude, LLM evaluation'],
    ['Data', 'PostgreSQL, SQL Server, Redis, Kafka, Pandas, InfluxDB'],
    ['Infrastructure', 'Docker, GitHub Actions, Azure, AWS, Railway, Linux'],
    ['Also', 'TypeScript, Next.js, Capacitor, Selenium, C#'],
  ],
  formacao: 'Education',
  cursos: [
    ['Computer Engineering', 'UFRN, Brazil', '2022'],
    ['Bachelor of Science and Technology', 'UFRN, Brazil', '2018'],
  ],
  idiomas: 'Languages',
  linguas: 'Portuguese (native). English (professional working proficiency, Duolingo score 107, 2026).',
};

export const cvs: Record<Idioma, Cv> = { pt, en };
