export type Locale = "pt" | "en";

export const locales = ["pt", "en"] as const;
export const defaultLocale: Locale = "pt";

type NavigationContent = {
  home: string;
  projects: string;
  caseStudy: string;
  about: string;
  resume: string;
  contact: string;
};

type ActionsContent = {
  viewProjects: string;
  contact: string;
  downloadResume: string;
  viewDetails: string;
  caseStudy: string;
  readStory: string;
  repository: string;
  liveDemo: string;
  viewAllProjects: string;
  backToProjects: string;
  githubProfile: string;
  linkedinProfile: string;
  downloadPt: string;
  downloadEn: string;
  emailMe: string;
  languagePt: string;
  languageEn: string;
  languagePtShort: string;
  languageEnShort: string;
};

type AccessibilityContent = {
  github: string;
  linkedin: string;
  languageToggle: string;
  themeToggle: string;
  switchToDarkTheme: string;
  switchToLightTheme: string;
  mainNavigation: string;
  mobileNavigation: string;
};

type HeroContent = {
  availability: string;
  badge: string;
  headlineLead: string;
  headlineAccent: string;
  description: string;
  institutionalLine: string;
  aboutLinkLabel: string;
  tags: string[];
};

type HomePageContent = {
  selectedWorkTitle: string;
  selectedWorkDescription: string;
  heroMainCaseCtaLabel: string;
  heroMainCaseCtaAriaLabel: string;
  projectsMainCaseHighlight: {
    badge: string;
    lineOne: string;
    lineTwo: string;
    ctaLabel: string;
  };
  caseTitle: string;
  caseDescription: string;
  caseContextLabel: string;
  caseCta: string;
  caseQuickSummaryTitle: string;
  caseQuickSummaryBullets: string[];
  engineeringMindsetTitle: string;
  engineeringMindsetDescription: string;
  engineeringMindsetItems: Array<{
    title: string;
    description: string;
  }>;
  finalCtaTitle: string;
  finalCtaDescription: string;
};

type ProjectsPageContent = {
  title: string;
  description: string;
  galleryLabel: string;
  overviewLabel: string;
  architectureLabel: string;
  engineeringHighlightsLabel: string;
  technicalDecisionsLabel: string;
  impactLabel: string;
  metricsLabel: string;
  stackLabel: string;
  linksLabel: string;
  liveLinkLabel: string;
  highlightsLabel: string;
  challengeLabel: string;
  solutionLabel: string;
  resultsLabel: string;
  notFoundTitle: string;
  notFoundDescription: string;
};

type AboutPageContent = {
  title: string;
  description: string;
  homeAbout: {
    layerOneLines: string[];
    expandLabel: string;
    workTitle: string;
    workBullets: string[];
    deliveredTitle: string;
    deliveredBullets: string[];
    studyingTitle: string;
    studyingLine: string;
    educationLine: string;
  };
  introTitle: string;
  introPoints: string[];
  timelineTitle: string;
  timelineItems: Array<{
    company: string;
    period: string;
    role: string;
    highlights: string[];
  }>;
  principlesTitle: string;
  principles: Array<{
    title: string;
    description: string;
  }>;
  impactTitle: string;
  impactPoints: string[];
  proofTitle: string;
  proofDescription: string;
  proofProjects: Array<{
    slug: string;
    title: string;
    description: string;
  }>;
  proofLinkLabel: string;
  exploringTitle: string;
  exploringDescription: string;
};

type ResumePageContent = {
  title: string;
  description: string;
  downloadTitle: string;
  highlights: string[];
  lastUpdateLabel: string;
  lastUpdateValue: string;
};

type ContactPageContent = {
  title: string;
  description: string;
  whatsappLabel: string;
  whatsappAriaLabel: string;
  whatsappMessage: string;
  whatsappResponseTime: string;
  copyEmailLabel: string;
  copyEmailSuccess: string;
};

type ExperienceItem = {
  company: string;
  period: string;
  role: string;
  bullets: string[];
};

type SkillCategory = {
  category: string;
  items: string[];
};

export type StudyAreaItem = {
  title: string;
  description: string;
};

type SeoContent = {
  siteName: string;
  defaultTitle: string;
  defaultDescription: string;
  keywords: string[];
};

type FooterContent = {
  rights: string;
  tagline: string;
  locationLabel: string;
  locationValue: string;
  navigationTitle: string;
  contactTitle: string;
  buildLine: string;
  backToTop: string;
};

export type LocalizedProfileContent = {
  localeLabel: string;
  profile: {
    name: string;
    role: string;
    email: string;
    githubUrl: string;
    linkedinUrl: string;
    whatsappUrl: string;
    whatsappDisplay: string;
    summary: string;
  };
  navigation: NavigationContent;
  actions: ActionsContent;
  accessibility: AccessibilityContent;
  hero: HeroContent;
  homePage: HomePageContent;
  projectsPage: ProjectsPageContent;
  aboutPage: AboutPageContent;
  resumePage: ResumePageContent;
  contactPage: ContactPageContent;
  sections: {
    experience: string;
    skills: string;
    studyAreas: string;
  };
  experience: ExperienceItem[];
  skills: SkillCategory[];
  studyAreas: StudyAreaItem[];
  seo: SeoContent;
  footer: FooterContent;
};

const sharedProfile = {
  name: "Antonio Carlos Martins Gomes",
  email: "antoniocarlossbcdd@gmail.com",
  githubUrl: "https://github.com/carlossb",
  linkedinUrl: "https://www.linkedin.com/in/antonio-carlos-martins/",
  whatsappUrl: "https://wa.me/5588992017400",
  whatsappDisplay: "+55 88 99201-7400",
};

const sharedSkills = {
  frontend: ["React", "Next.js", "TypeScript"],
  backend: ["Node.js", "REST APIs"],
  quality: ["Jest", "Clean Code"],
  cloud: ["AWS (Lambda, API Gateway, SQS, DynamoDB, S3)", "Git"],
  databases: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  architecture: ["DDD", "Hexagonal Architecture"],
};

export const studyAreas: Record<Locale, StudyAreaItem[]> = {
  pt: [
    {
      title: "Python",
      description:
        "Estudo aplicado ao backend, automações e fundamentos para IA e segurança.",
    },
    {
      title: "Security",
      description:
        "Fundamentos de segurança em aplicações web, autenticação, boas práticas e OWASP.",
    },
    {
      title: "Inteligência Artificial",
      description:
        "Exploração de fundamentos de IA, LLMs e integração de IA em aplicações web.",
    },
    {
      title: "Inglês (Autodidata)",
      description:
        "Evolução contínua e autodidata para comunicação técnica clara em contexto internacional (documentação, reuniões e colaboração).",
    },
  ],
  en: [
    {
      title: "Python",
      description:
        "Applied studies focused on backend development, automation, and foundations for AI and security.",
    },
    {
      title: "Security",
      description:
        "Web application security fundamentals, authentication strategies, best practices and OWASP.",
    },
    {
      title: "Artificial Intelligence",
      description:
        "Exploring AI fundamentals, LLMs and AI integration into web applications.",
    },
    {
      title: "English (Self-taught)",
      description:
        "Continuous self-taught improvement for clear technical communication in international contexts (documentation, meetings, and collaboration).",
    },
  ],
};

export const profileContent: Record<Locale, LocalizedProfileContent> = {
  pt: {
    localeLabel: "PT",
    profile: {
      ...sharedProfile,
      role: "Engenheiro de Software Fullstack",
      summary:
        "Engenheiro de Software Fullstack com experiência na construção de produtos SaaS, plataformas operacionais e infraestrutura de mensagens. Trabalho com React, Next.js, Node.js e TypeScript, conectando produto, arquitetura e operação.",
    },
    navigation: {
      home: "Início",
      projects: "Projetos",
      caseStudy: "Case ONG",
      about: "Sobre",
      resume: "Currículo",
      contact: "Contato",
    },
    actions: {
      viewProjects: "Ver Projetos",
      contact: "Contato",
      downloadResume: "Baixar Currículo",
      viewDetails: "Ver detalhes",
      caseStudy: "Case",
      readStory: "Ler a história",
      repository: "Repositório",
      liveDemo: "Projeto ao vivo",
      viewAllProjects: "Ver todos os projetos",
      backToProjects: "Voltar para projetos",
      githubProfile: "GitHub",
      linkedinProfile: "LinkedIn",
      downloadPt: "Baixar currículo (PT)",
      downloadEn: "Baixar currículo (EN)",
      emailMe: "Enviar e-mail",
      languagePt: "Português",
      languageEn: "Inglês",
      languagePtShort: "PT",
      languageEnShort: "EN",
    },
    accessibility: {
      github: "Abrir perfil do GitHub",
      linkedin: "Abrir perfil do LinkedIn",
      languageToggle: "Alternar idioma",
      themeToggle: "Alternar tema",
      switchToDarkTheme: "Ativar tema escuro",
      switchToLightTheme: "Ativar tema claro",
      mainNavigation: "Navegação principal",
      mobileNavigation: "Navegação mobile",
    },
    hero: {
      availability: "Disponível para vagas remotas",
      badge: "",
      headlineLead: "Oi, eu sou o Antonio.",
      headlineAccent: "Eu gosto de pôr ideias para funcionar.",
      description:
        "Construo sistemas, interfaces e automações para problemas que parecem maiores do que deveriam. Às vezes começo pelo código; quase sempre começo tentando entender por que aquilo ficou complicado.",
      institutionalLine:
        "Desenvolvedor Fullstack · React, Next.js, Node.js e TypeScript · São Benedito/CE · remoto · aberto a vagas",
      aboutLinkLabel: "Um pouco sobre mim →",
      tags: ["Produtos SaaS", "Infraestrutura e integrações", "Performance e resiliência"],
    },
    homePage: {
      selectedWorkTitle: "Coisas que já coloquei para funcionar",
      selectedWorkDescription:
        "Algumas coisas que construí, tirei do papel e acompanhei de perto.",
      heroMainCaseCtaLabel: "Ver case: Pitomba Bio",
      heroMainCaseCtaAriaLabel:
        "Ver case principal Pitomba Bio com arquitetura, decisões técnicas e impacto em produção",
      projectsMainCaseHighlight: {
        badge: "Case principal",
        lineOne:
          "Pitomba Bio: micro-SaaS de presença digital com editor visual, temas cadastráveis e publicação integrada.",
        lineTwo:
          "Case com foco em experiência de edição, persistência otimista e evolução de produto sem quebrar o banco.",
        ctaLabel: "Ler case completo",
      },
      caseTitle: "Case em Profundidade",
      caseDescription:
        "Pitomba Bio: contexto real, decisões técnicas e impacto de produto.",
      caseContextLabel: "Contexto",
      caseCta: "Ver case Pitomba Bio",
      caseQuickSummaryTitle: "Resumo rápido do case",
      caseQuickSummaryBullets: [
        "Problema: criar uma página digital exigia configurar várias partes separadas.",
        "Problema: editores tradicionais criavam fricção para profissionais e negócios locais.",
        "Solução: editor contextual em que a própria bio funciona como preview e área de edição.",
        "Solução: temas como registros de catálogo e persistência otimista com controle de revisão.",
        "Resultado: o usuário consegue editar diretamente o resultado que será publicado.",
        "Resultado: novos temas e blocos podem evoluir sem reestruturar o banco.",
      ],
      engineeringMindsetTitle: "Mentalidade de Engenharia",
      engineeringMindsetDescription:
        "Princípios que guiam minha tomada de decisão em produto e arquitetura.",
      engineeringMindsetItems: [
        {
          title: "Performance como Base",
          description:
            "Arquitetura e implementação orientadas para carregamento rápido, eficiência e boa experiência em dispositivos reais.",
        },
        {
          title: "Decisões Guiadas por Produto",
          description:
            "Priorização técnica alinhada com impacto de negócio, clareza de fluxo e redução de fricção para o usuário final.",
        },
        {
          title: "Manutenibilidade em Escala",
          description:
            "Código modular, tipagem forte e padrões consistentes para acelerar evolução sem comprometer qualidade.",
        },
      ],
      finalCtaTitle:
        "Aberto a vagas fullstack remotas em produtos que precisam de autonomia técnica.",
      finalCtaDescription:
        "Se você busca alguém para tocar front e back com responsabilidade, clareza arquitetural e foco em produção, vamos conversar.",
    },
    projectsPage: {
      title: "Projetos",
      description:
        "Cases com foco em arquitetura, integrações, fluxo de produto e entrega em produção.",
      galleryLabel: "Galeria do produto",
      overviewLabel: "Visão geral",
      architectureLabel: "Arquitetura",
      engineeringHighlightsLabel: "Destaques de Engenharia",
      technicalDecisionsLabel: "Decisões técnicas",
      impactLabel: "Impacto",
      metricsLabel: "Métricas",
      stackLabel: "Tecnologias",
      linksLabel: "Links",
      liveLinkLabel: "Link ao vivo",
      highlightsLabel: "Destaques",
      challengeLabel: "Desafio",
      solutionLabel: "Solução",
      resultsLabel: "Resultado",
      notFoundTitle: "Projeto não encontrado",
      notFoundDescription:
        "O case solicitado não está disponível. Você pode voltar para a lista completa de projetos.",
    },
    aboutPage: {
      title: "Sobre",
      description:
        "Construo produtos web que precisam funcionar de verdade, do front-end à operação em produção.",
      homeAbout: {
        layerOneLines: [
          "Sou desenvolvedor fullstack desde 2021 no ecossistema JavaScript, com experiência na evolução de plataformas de automação e chatbots.",
          "Tenho vivência com modernização de legados, performance, testes automatizados, virtualização, caching e arquiteturas desacopladas.",
          "Na Ligo.cloud, continuei a evolução do Ligo Bots, contribuindo também em iniciativas de migração para AWS e arquitetura serverless.",
          "Na Code7, atuei na sustentação e evolução da Boteria, equilibrando legado, integrações e entrega contínua de novas funcionalidades.",
        ],
        expandLabel: "Ver detalhes sobre como eu trabalho",
        workTitle: "Como eu trabalho",
        workBullets: [
          "Começo pelo problema de negócio e pelos fluxos mais críticos antes de discutir stack ou arquitetura.",
          "Busco estruturas simples de manter: módulos claros, contratos previsíveis e tipagem forte.",
          "Trato confiabilidade como parte do produto: validação, idempotência, logs e rastreabilidade.",
          "Prefiro entregas curtas e frequentes, com foco em impacto real para usuário e operação.",
        ],
        deliveredTitle: "O que eu já entreguei",
        deliveredBullets: [
          "ONG Tudo por Amor: site institucional com CMS headless, SEO técnico e autonomia editorial para a equipe.",
          "ÓticaPlus: ficha digital que substitui a ficha de papel da ótica — compra, produção, entrega, carnê e garantia com um único saldo verdadeiro em todas as telas. Nova versão fechada, ainda sem usuários reais.",
          "Provedor Connect e Digital.Net: produtos para ISP com autoatendimento, painel admin, APIs e padronização operacional.",
          "Gordo Construções e Tia Emília: fluxos de catálogo, leads, pagamento e automação com foco em operação real.",
        ],
        studyingTitle: "Agora estudando",
        studyingLine:
          "Python, fundamentos de segurança em aplicações web (OWASP e autenticação), IA aplicada a produtos web e inglês autodidata para comunicação técnica.",
        educationLine:
          "Formação: Técnico em Redes de Computadores (concluído) — EEEP Prof. Sebastião Vasconcelos Sobrinho, 2008–2011.",
      },
      introTitle: "Introdução",
      introPoints: [
        "Sou desenvolvedor fullstack com foco em plataformas de automação, chatbots, integrações e fluxos críticos em produto.",
        "Trabalho no front e no back, atuando com React, Next.js, Node.js, APIs, filas, banco de dados e entrega em produção.",
        "Tenho experiência com modernização de legados, performance, testes automatizados, caching e arquiteturas mais desacopladas.",
        "Costumo agregar mais valor em times que precisam evoluir produto sem perder estabilidade, manutenibilidade e visão de longo prazo.",
      ],
      timelineTitle: "Linha da Carreira",
      timelineItems: [
        {
          company: "Produtos próprios e projetos independentes",
          period: "2025 – hoje",
          role: "Desenvolvedor Fullstack",
          highlights: [
            "Construção e teste de produtos próprios (Pitomba Bio, Mercantils e ÓticaPlus), ainda sem usuários reais em produção.",
            "Gordo Construções: cliente real em produção, com site institucional e painel administrativo.",
            "ONG Tudo por Amor: site institucional com CMS headless feito para a ONG.",
          ],
        },
        {
          company: "Ligo.cloud",
          period: "abr. 2024 – abr. 2025",
          role: "Analista de Desenvolvimento de Sistemas",
          highlights: [
            "Continuidade da atuação no Ligo Bots após a transição da Code7, com foco em escalabilidade e atendimento a maiores volumes.",
            "Participação em iniciativas de migração de GCP para AWS e evolução de infraestrutura para suportar crescimento do produto.",
            "Desenvolvimento de funcionalidades serverless com AWS Lambda, API Gateway, SQS, DynamoDB e S3.",
            "Apoio à evolução para arquiteturas mais desacopladas, com testes automatizados, performance e maior manutenibilidade.",
          ],
        },
        {
          company: "Code7",
          period: "mai. 2021 – abr. 2024",
          role: "Analista de Desenvolvimento de Sistemas",
          highlights: [
            "Atuação no desenvolvimento e sustentação da Code7 Boteria, plataforma para criação e gestão de chatbots.",
            "Participação na modernização de um sistema legado, com interfaces em React e backend Node.js para orquestração e processamento assíncrono.",
            "Experiência com MongoDB, Redis e integrações com APIs externas em cenários de maior volume e evolução contínua do produto.",
          ],
        },
      ],
      principlesTitle: "Como eu trabalho",
      principles: [
        {
          title: "Contexto primeiro, código depois",
          description:
            "Entendo restrições de produto e operação antes de decidir implementação.",
        },
        {
          title: "Performance por padrão",
          description:
            "Busco respostas rápidas e arquitetura eficiente desde o primeiro deploy.",
        },
        {
          title: "Entrega sustentável",
          description:
            "Prefiro soluções legíveis e evolutivas para manter velocidade com qualidade.",
        },
      ],
      impactTitle: "Onde entrego mais valor",
      impactPoints: [
        "Produtos SaaS e plataformas operacionais que concentram fluxo de negócio em um só lugar.",
        "Integrações com pagamentos, webhooks, APIs externas e regras de acesso com foco em confiabilidade.",
        "Refatoração de APIs e fluxos para reduzir fricção, retrabalho e risco operacional.",
      ],
      proofTitle: "Provas",
      proofDescription:
        "Cases reais que mostram o tipo de problema que eu resolvo, as decisões que tomo e o impacto da entrega em produção.",
      proofProjects: [
        {
          slug: "ong-tudo-por-amor",
          title: "ONG Tudo por Amor",
          description:
            "Site institucional com CMS headless, SEO técnico e autonomia editorial.",
        },
        {
          slug: "otica-plus",
          title: "ÓticaPlus",
          description:
            "Ficha digital da ótica sem papel: saldo único calculado no backend, carnê rastreável e entrega com valor em aberto sob confirmação explícita.",
        },
        {
          slug: "digital-net-telecom",
          title: "Digital.Net Telecom",
          description:
            "Plataforma fullstack com arquitetura multi-cidade, painel admin e APIs validadas.",
        },
      ],
      proofLinkLabel: "Ver case",
      exploringTitle: "Explorando agora",
      exploringDescription:
        "Áreas em estudo contínuo para ampliar capacidade técnica e visão de produto.",
    },
    resumePage: {
      title: "Currículo",
      description:
        "Baixe meu currículo em português em PDF.",
      downloadTitle: "Downloads",
      highlights: [
        "Desde 2021 construindo aplicações fullstack: Code7, Ligo.cloud e produtos próprios.",
        "Experiência prática com SaaS, integrações, billing, performance e arquitetura escalável.",
        "Foco em produto, qualidade técnica e execução ponta a ponta.",
      ],
      lastUpdateLabel: "Última atualização",
      lastUpdateValue: "Dezembro de 2026",
    },
    contactPage: {
      title: "Contato",
      description:
        "Converso sobre vagas fullstack remotas e oportunidades em times de produto que precisem de alguém para atuar ponta a ponta.",
      whatsappLabel: "Conversar sobre oportunidade",
      whatsappAriaLabel: "Chamar no WhatsApp para conversar sobre oportunidade",
      whatsappMessage:
        "Oi Antônio! Vi seu portfólio e quero conversar sobre uma oportunidade.",
      whatsappResponseTime: "Respondo em até 24h.",
      copyEmailLabel: "Copiar e-mail",
      copyEmailSuccess: "Copiado!",
    },
    sections: {
      experience: "Experiência",
      skills: "Habilidades",
      studyAreas: "Áreas de Estudo",
    },
    experience: [
      {
        company: "Produtos próprios e projetos independentes",
        period: "2025 – hoje",
        role: "Desenvolvedor Fullstack",
        bullets: [
          "Construção e teste de produtos próprios (Pitomba Bio, Mercantils e ÓticaPlus), ainda sem usuários reais em produção.",
          "Gordo Construções: cliente real em produção, com site institucional e painel administrativo.",
          "ONG Tudo por Amor: site institucional com CMS headless feito para a ONG.",
        ],
      },
      {
        company: "Ligo.cloud",
        period: "abr. 2024 – abr. 2025",
        role: "Analista de Desenvolvimento de Sistemas",
        bullets: [
          "Continuidade da atuação no produto iniciado na Code7 Boteria após a transição estrutural para a Ligo.cloud.",
          "Atuação na evolução do Ligo Bots, plataforma para jornadas conversacionais com foco em escalabilidade e maior volume.",
          "Participação em iniciativas de migração de GCP para AWS para suportar crescimento, carga e performance.",
          "Desenvolvimento de funcionalidades serverless com AWS Lambda, API Gateway, SQS, DynamoDB e S3.",
          "Apoio na evolução para arquiteturas mais desacopladas, com foco em manutenibilidade, testabilidade e testes automatizados.",
          "Atuação orientada a performance e escalabilidade em um contexto de produto em expansão.",
        ],
      },
      {
        company: "Code7",
        period: "mai. 2021 – abr. 2024",
        role: "Analista de Desenvolvimento de Sistemas",
        bullets: [
          "Atuação no desenvolvimento e sustentação da Code7 Boteria, plataforma para criação e gestão de chatbots.",
          "Participação na modernização de um sistema legado, equilibrando sustentação e evolução contínua do produto.",
          "Desenvolvimento de interfaces em React (SPA), com foco em usabilidade e performance em fluxos complexos.",
          "Integração com backend Node.js em módulos de orquestração, processamento assíncrono e uso de filas.",
          "Experiência com MongoDB e Redis em cenários de grande volume de dados e necessidade de otimização de acesso.",
          "Implementação de integrações com múltiplas APIs externas para suportar automações e jornadas conversacionais.",
        ],
      },
    ],
    skills: [
      { category: "Front-end", items: sharedSkills.frontend },
      { category: "Back-end", items: sharedSkills.backend },
      { category: "Qualidade", items: sharedSkills.quality },
      { category: "Cloud/DevOps", items: sharedSkills.cloud },
      { category: "Bancos de Dados", items: sharedSkills.databases },
      { category: "Arquitetura", items: sharedSkills.architecture },
    ],
    studyAreas: studyAreas.pt,
    seo: {
      siteName: "Antonio Gomes | Portfólio",
      defaultTitle: "Antonio Gomes | Desenvolvedor Fullstack",
      defaultDescription:
        "Portfólio de Antonio Gomes, desenvolvedor fullstack com foco em SaaS, painéis administrativos, integrações críticas e produtos em produção.",
      keywords: [
        "Antonio Gomes",
        "Desenvolvedor Fullstack",
        "Next.js",
        "React",
        "TypeScript",
        "Portfolio",
      ],
    },
    footer: {
      rights: "© {year} {name}. Todos os direitos reservados.",
      tagline: "Desenvolvedor fullstack para produtos digitais com operação real.",
      locationLabel: "Localização",
      locationValue: "Brasil / Remoto",
      navigationTitle: "Navegação",
      contactTitle: "Contato",
      buildLine: "Construído com Next.js • Hospedado na Vercel",
      backToTop: "Voltar ao topo",
    },
  },
  en: {
    localeLabel: "EN",
    profile: {
      ...sharedProfile,
      role: "Full-Stack Software Engineer",
      summary:
        "Full-stack software engineer experienced in building SaaS products, operational platforms, and messaging infrastructure. I work with React, Next.js, Node.js, and TypeScript, connecting product, architecture, and operations.",
    },
    navigation: {
      home: "Home",
      projects: "Projects",
      caseStudy: "ONG Case",
      about: "About",
      resume: "Resume",
      contact: "Contact",
    },
    actions: {
      viewProjects: "View Projects",
      contact: "Contact",
      downloadResume: "Download Resume",
      viewDetails: "View details",
      caseStudy: "Case",
      readStory: "Read the story",
      repository: "Repo",
      liveDemo: "Live demo",
      viewAllProjects: "View all projects",
      backToProjects: "Back to projects",
      githubProfile: "GitHub",
      linkedinProfile: "LinkedIn",
      downloadPt: "Download resume (PT)",
      downloadEn: "Download resume (EN)",
      emailMe: "Send e-mail",
      languagePt: "Portuguese",
      languageEn: "English",
      languagePtShort: "PT",
      languageEnShort: "EN",
    },
    accessibility: {
      github: "Open GitHub profile",
      linkedin: "Open LinkedIn profile",
      languageToggle: "Toggle language",
      themeToggle: "Toggle theme",
      switchToDarkTheme: "Switch to dark theme",
      switchToLightTheme: "Switch to light theme",
      mainNavigation: "Main navigation",
      mobileNavigation: "Mobile navigation",
    },
    hero: {
      availability: "Open to remote roles",
      badge: "",
      headlineLead: "Hi, I'm Antonio.",
      headlineAccent: "I like turning ideas into working things.",
      description:
        "I build systems, interfaces, and automations for problems that seem bigger than they should be. Sometimes I start with code; most of the time, I start by asking why things got complicated.",
      institutionalLine:
        "Full-Stack Developer · React, Next.js, Node.js and TypeScript · São Benedito/CE, Brazil · remote · open to roles",
      aboutLinkLabel: "A little about me →",
      tags: ["SaaS products", "Infrastructure and integrations", "Performance and resilience"],
    },
    homePage: {
      selectedWorkTitle: "Things I have put into the world",
      selectedWorkDescription:
        "A few things I built, shipped, and stayed close to.",
      heroMainCaseCtaLabel: "View case: Pitomba Bio",
      heroMainCaseCtaAriaLabel:
        "View main case study Pitomba Bio with architecture, technical decisions and product impact",
      projectsMainCaseHighlight: {
        badge: "Main case",
        lineOne:
          "Pitomba Bio: digital presence micro-SaaS with a visual editor, database-driven themes, and integrated publishing.",
        lineTwo:
          "Case focused on editing experience, optimistic persistence, and product evolution without breaking the database.",
        ctaLabel: "Read full case study",
      },
      caseTitle: "Deep Case Study",
      caseDescription:
        "Pitomba Bio: real context, technical decisions, and product impact.",
      caseContextLabel: "Context",
      caseCta: "View Pitomba Bio case",
      caseQuickSummaryTitle: "Quick case summary",
      caseQuickSummaryBullets: [
        "Problem: creating a digital page required configuring separate parts.",
        "Problem: traditional editors created friction for professionals and local businesses.",
        "Solution: a contextual editor where the bio itself works as preview and editing surface.",
        "Solution: database-driven themes and optimistic persistence with revision control.",
        "Result: users edit the result they are going to publish directly.",
        "Result: new themes and blocks can evolve without restructuring the database.",
      ],
      engineeringMindsetTitle: "Engineering Mindset",
      engineeringMindsetDescription:
        "Core principles that drive my product and architecture decisions.",
      engineeringMindsetItems: [
        {
          title: "Performance as Baseline",
          description:
            "Architecture and implementation decisions built around fast loading, efficiency, and real-device UX quality.",
        },
        {
          title: "Product-Driven Decisions",
          description:
            "Technical priorities aligned with business impact, clarity of flow, and reduced user friction.",
        },
        {
          title: "Maintainability at Scale",
          description:
            "Modular code, strong typing, and consistent patterns to scale delivery without sacrificing quality.",
        },
      ],
      finalCtaTitle:
        "Open to remote full-stack roles in products that need strong technical ownership.",
      finalCtaDescription:
        "If you need someone who can handle frontend and backend with responsibility, architectural clarity, and production focus, let's talk.",
    },
    projectsPage: {
      title: "Projects",
      description:
        "Case studies focused on architecture, integrations, product flow, and production delivery.",
      galleryLabel: "Product gallery",
      overviewLabel: "Overview",
      architectureLabel: "Architecture",
      engineeringHighlightsLabel: "Engineering Highlights",
      technicalDecisionsLabel: "Technical Decisions",
      impactLabel: "Impact",
      metricsLabel: "Metrics",
      stackLabel: "Stack",
      linksLabel: "Links",
      liveLinkLabel: "Live Link",
      highlightsLabel: "Highlights",
      challengeLabel: "Challenge",
      solutionLabel: "Solution",
      resultsLabel: "Results",
      notFoundTitle: "Project not found",
      notFoundDescription:
        "The requested case study is not available. You can return to the complete projects list.",
    },
    aboutPage: {
      title: "About",
      description:
        "I build web products that need to work in the real world, from frontend to production operations.",
      homeAbout: {
        layerOneLines: [
          "I am a full-stack developer since 2021 in the JavaScript ecosystem, with hands-on experience evolving automation and chatbot platforms.",
          "My background includes legacy modernization, performance work, automated testing, virtualization, caching, and decoupled architectures.",
          "At Ligo.cloud, I continued the evolution of Ligo Bots while contributing to AWS migration initiatives and serverless architecture.",
          "At Code7, I worked on the maintenance and evolution of Boteria, balancing legacy constraints, integrations, and continuous feature delivery.",
        ],
        expandLabel: "See details about how I work",
        workTitle: "How I work",
        workBullets: [
          "I start from the business problem and the most critical flows before discussing stack or architecture.",
          "I aim for systems that are easy to maintain: clear modules, predictable contracts, and strong typing.",
          "I treat reliability as part of the product: validation, idempotency, logs, and traceability.",
          "I prefer short, frequent deliveries focused on real impact for users and operations.",
        ],
        deliveredTitle: "What I have delivered",
        deliveredBullets: [
          "ONG Tudo por Amor: institutional website with headless CMS, technical SEO, and editorial autonomy for the team.",
          "ÓticaPlus: a digital record replacing the optical shop's paper card — purchase, production, delivery, installments, and warranty with one true balance on every screen. New version closed, not yet with real users.",
          "Provedor Connect and Digital.Net: ISP products with self-service, admin dashboards, APIs, and operational standardization.",
          "Gordo Construções and Tia Emília: catalog, lead, payment, and automation flows focused on real-world operations.",
        ],
        studyingTitle: "Currently studying",
        studyingLine:
          "Python, web application security fundamentals (OWASP and authentication), AI applied to web products, and self-taught English for technical communication.",
        educationLine:
          "Education: Technical degree in Computer Networks (completed) — EEEP Prof. Sebastião Vasconcelos Sobrinho, 2008–2011.",
      },
      introTitle: "Introduction",
      introPoints: [
        "I am a full-stack developer focused on automation platforms, chatbots, integrations, and critical product flows.",
        "I work across frontend and backend, handling React, Next.js, Node.js, APIs, queues, databases, and production delivery.",
        "My experience includes legacy modernization, performance work, automated testing, caching, and more decoupled architectures.",
        "I add the most value in teams that need to evolve products without losing stability, maintainability, or long-term technical vision.",
      ],
      timelineTitle: "Career Timeline",
      timelineItems: [
        {
          company: "Own products and independent projects",
          period: "2025 – present",
          role: "Full-Stack Developer",
          highlights: [
            "Building and testing my own products (Pitomba Bio, Mercantils, and ÓticaPlus), not yet with real users in production.",
            "Gordo Construções: a real client in production, with an institutional website and admin panel.",
            "ONG Tudo por Amor: institutional website with a headless CMS built for the NGO.",
          ],
        },
        {
          company: "Ligo.cloud",
          period: "Apr 2024 – Apr 2025",
          role: "Systems Development Analyst",
          highlights: [
            "Continued working on Ligo Bots after the transition from Code7, focusing on scalability and larger-volume conversational flows.",
            "Contributed to GCP-to-AWS migration initiatives and infrastructure changes to support product growth.",
            "Built serverless features with AWS Lambda, API Gateway, SQS, DynamoDB, and S3.",
            "Supported the move toward more decoupled architectures, with emphasis on automated testing, performance, and maintainability.",
          ],
        },
        {
          company: "Code7",
          period: "May 2021 – Apr 2024",
          role: "Systems Development Analyst",
          highlights: [
            "Worked on the development and maintenance of Code7 Boteria, a platform for creating and managing chatbots.",
            "Participated in the modernization of a legacy system, with React interfaces and Node.js backend modules for orchestration and async processing.",
            "Worked with MongoDB, Redis, and multiple external APIs in higher-volume product scenarios.",
          ],
        },
      ],
      principlesTitle: "How I work",
      principles: [
        {
          title: "Context first, code second",
          description:
            "I align implementation choices with product and operational constraints.",
        },
        {
          title: "Performance by default",
          description:
            "I design for speed and efficiency from the first production release.",
        },
        {
          title: "Sustainable delivery",
          description:
            "I prioritize maintainable solutions that keep teams moving fast with quality.",
        },
      ],
      impactTitle: "Where I deliver the most",
      impactPoints: [
        "SaaS products and operational platforms that bring core business flows into one place.",
        "Integrations with payments, webhooks, external APIs, and access rules with a reliability-first mindset.",
        "API and workflow refactoring that reduces friction, rework, and operational risk.",
      ],
      proofTitle: "Proof",
      proofDescription:
        "Real projects that show the kinds of problems I solve, the decisions I make, and the impact of shipping to production.",
      proofProjects: [
        {
          slug: "ong-tudo-por-amor",
          title: "ONG Tudo por Amor",
          description:
            "Institutional website with headless CMS, technical SEO, and editorial autonomy.",
        },
        {
          slug: "otica-plus",
          title: "ÓticaPlus",
          description:
            "Paperless optical shop record: one backend-computed balance, traceable installments, and delivery with an open amount only under explicit confirmation.",
        },
        {
          slug: "digital-net-telecom",
          title: "Digital.Net Telecom",
          description:
            "Fullstack ISP platform with multi-city architecture, admin dashboard, and validated APIs.",
        },
      ],
      proofLinkLabel: "View case",
      exploringTitle: "Exploring now",
      exploringDescription:
        "Continuous study tracks to expand technical capability and product thinking.",
    },
    resumePage: {
      title: "Resume",
      description: "Download my resume in Portuguese (PDF).",
      downloadTitle: "Downloads",
      highlights: [
        "Building full-stack applications since 2021: Code7, Ligo.cloud, and my own products.",
        "Hands-on work with SaaS, integrations, billing, performance, and scalable architecture.",
        "Strong focus on product, technical quality, and end-to-end execution.",
      ],
      lastUpdateLabel: "Last update",
      lastUpdateValue: "December 2026",
    },
    contactPage: {
      title: "Contact",
      description:
        "I am open to remote full-stack roles and product teams that need someone who can work end to end.",
      whatsappLabel: "Talk about an opportunity",
      whatsappAriaLabel: "Open WhatsApp to talk about an opportunity",
      whatsappMessage:
        "Hi Antonio! I saw your portfolio and would like to talk about an opportunity.",
      whatsappResponseTime: "I usually reply within 24 hours.",
      copyEmailLabel: "Copy email",
      copyEmailSuccess: "Copied!",
    },
    sections: {
      experience: "Experience",
      skills: "Skills",
      studyAreas: "Study Areas",
    },
    experience: [
      {
        company: "Own products and independent projects",
        period: "2025 – present",
        role: "Full-Stack Developer",
        bullets: [
          "Building and testing my own products (Pitomba Bio, Mercantils, and ÓticaPlus), not yet with real users in production.",
          "Gordo Construções: a real client in production, with an institutional website and admin panel.",
          "ONG Tudo por Amor: institutional website with a headless CMS built for the NGO.",
        ],
      },
      {
        company: "Ligo.cloud",
        period: "Apr 2024 – Apr 2025",
        role: "Systems Development Analyst",
        bullets: [
          "Continued working on the product that started as Code7 Boteria after the structural transition to Ligo.cloud.",
          "Worked on the evolution of Ligo Bots, a platform for conversational journeys with focus on scalability and larger volumes.",
          "Contributed to GCP-to-AWS migration initiatives to support growth, load, and performance.",
          "Developed serverless features using AWS Lambda, API Gateway, SQS, DynamoDB, and S3.",
          "Supported the move toward more decoupled architectures, with focus on maintainability, testability, and automated testing.",
          "Worked with strong attention to performance and scalability in a growing product context.",
        ],
      },
      {
        company: "Code7",
        period: "May 2021 – Apr 2024",
        role: "Systems Development Analyst",
        bullets: [
          "Worked on the development and maintenance of Code7 Boteria, a platform for creating and managing chatbots.",
          "Participated in the modernization of a legacy system while balancing support work and continuous product evolution.",
          "Built React SPA interfaces with focus on usability and performance in complex flows.",
          "Integrated with Node.js backend modules for orchestration, asynchronous processing, and queue-based workflows.",
          "Worked with MongoDB and Redis in higher-volume scenarios with optimization needs.",
          "Implemented integrations with multiple external APIs to support automation and conversational journeys.",
        ],
      },
    ],
    skills: [
      { category: "Frontend", items: sharedSkills.frontend },
      { category: "Backend", items: sharedSkills.backend },
      { category: "Quality", items: sharedSkills.quality },
      { category: "Cloud/DevOps", items: sharedSkills.cloud },
      { category: "Databases", items: sharedSkills.databases },
      { category: "Architecture", items: sharedSkills.architecture },
    ],
    studyAreas: studyAreas.en,
    seo: {
      siteName: "Antonio Gomes | Portfolio",
      defaultTitle: "Antonio Gomes | Full-Stack Developer",
      defaultDescription:
        "Portfolio of Antonio Gomes, a full-stack developer focused on SaaS, admin dashboards, critical integrations, and production systems.",
      keywords: [
        "Antonio Gomes",
        "Full-Stack Developer",
        "Next.js",
        "React",
        "TypeScript",
        "Portfolio",
      ],
    },
    footer: {
      rights: "© {year} {name}. All rights reserved.",
      tagline: "Full-stack developer for digital products with real operations.",
      locationLabel: "Location",
      locationValue: "Brazil / Remote",
      navigationTitle: "Navigation",
      contactTitle: "Contact",
      buildLine: "Built with Next.js • Hosted on Vercel",
      backToTop: "Back to top",
    },
  },
};
