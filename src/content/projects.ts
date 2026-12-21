import type { Locale } from "@/content/profile";

type LocalizedText = string | Record<Locale, string>;
type LocalizedList = string[] | Record<Locale, string[]>;

export type ProjectLink = {
  label: string;
  href: string;
};

export type ProjectScreenshot = {
  src: string;
  alt: LocalizedText;
  type?: "image" | "video";
  poster?: string;
  caption?: LocalizedText;
};

export type ProjectMetric = {
  label: LocalizedText;
  value: LocalizedText;
};

export type Project = {
  slug: string;
  title: LocalizedText;
  mainCase?: boolean;
  cardImage?: ProjectScreenshot;
  shortDescription?: LocalizedText;
  liveUrl?: string;
  stack: string[];
  summary?: LocalizedText;
  description?: LocalizedText;
  challenge?: LocalizedText;
  solution?: LocalizedText;
  results?: LocalizedList;
  highlights?: LocalizedList;
  architecture?: LocalizedList;
  technicalDecisions?: LocalizedList;
  impact?: LocalizedList;
  gallery?: ProjectScreenshot[];
  metrics?: ProjectMetric[];
  links?: ProjectLink[];
  featured?: boolean;
  seoTitle?: string;
};

export const projects: Project[] = [
  {
    slug: "pitomba-bio",
    title: {
      pt: "Pitomba Bio – Micro-SaaS de presença digital",
      en: "Pitomba Bio – Digital presence micro-SaaS",
    },
    mainCase: true,
    cardImage: {
      src: "/cases/pitomba-bio/home.png",
      alt: {
        pt: "Landing page do Pitomba Bio com preview de uma bio publicada",
        en: "Pitomba Bio landing page with a published bio preview",
      },
    },
    shortDescription: {
      pt: "Micro-SaaS para profissionais e negócios locais criarem, personalizarem e publicarem uma página de bio com editor visual.",
      en: "Micro-SaaS for professionals and local businesses to create, customize, and publish a visual bio page.",
    },
    description: {
      pt: "Produto próprio desenvolvido com Next.js, React, MongoDB e Vercel Blob para transformar a página pública no próprio editor. Combina rascunho local, publicação, temas cadastráveis, blocos modulares, QR Code, analytics anônimo e onboarding guiado.",
      en: "Own product built with Next.js, React, MongoDB, and Vercel Blob, turning the public page into the editor itself. It combines local drafts, database-driven themes, modular blocks, QR codes, anonymous analytics, and guided onboarding.",
    },
    challenge: {
      pt: "Pequenos negócios precisavam de uma presença digital simples, mas editores tradicionais adicionavam complexidade. O desafio era criar uma experiência de publicação acessível sem abrir mão de flexibilidade visual e consistência de dados.",
      en: "Small businesses needed a simple digital presence, but traditional editors added complexity. The challenge was creating an accessible publishing experience without giving up visual flexibility or data consistency.",
    },
    solution: {
      pt: "Estruturei um editor contextual em que a própria bio funciona como preview e área de edição. Implementei persistência otimista com controle de revisão, catálogo de temas como registros no banco, auto-detecção de links, blocos por nicho e cálculo de horário de atendimento.",
      en: "I structured a contextual editor where the bio itself works as both preview and editing surface. I implemented optimistic persistence with revision control, database-driven themes, link auto-detection, niche-specific blocks, and business-hours status calculation.",
    },
    stack: ["Next.js 16", "React 19", "TypeScript", "MongoDB", "Vercel Blob", "Framer Motion", "Tailwind CSS"],
    highlights: {
      pt: ["Editor visual contextual com blocos modulares", "Rascunho local e publicação integrada ao cadastro", "Temas cadastráveis sem nova alteração de schema", "Persistência otimista com controle de concorrência", "Onboarding guiado e analytics anônimo"],
      en: ["Contextual visual editor with modular blocks", "Local drafts and publishing integrated with signup", "Database-driven themes without schema changes", "Optimistic persistence with concurrency control", "Guided onboarding and anonymous analytics"],
    },
    architecture: {
      pt: ["Next.js App Router com rotas públicas e editor autenticado", "MongoDB para páginas, temas e contas", "Vercel Blob para imagens e mídia", "Persistência local para rascunhos sem cadastro"],
      en: ["Next.js App Router with public routes and authenticated editor", "MongoDB for pages, themes, and accounts", "Vercel Blob for images and media", "Local persistence for drafts before signup"],
    },
    technicalDecisions: {
      pt: ["Editor contextual para reduzir a distância entre editar e publicar.", "Temas como registros de catálogo para permitir evolução visual sem migrações frequentes.", "Persistência otimista com revisão para evitar sobrescrita silenciosa."],
      en: ["A contextual editor to reduce the distance between editing and publishing.", "Database-driven theme records to allow visual evolution without frequent migrations.", "Optimistic persistence with revision control to prevent silent overwrites."],
    },
    impact: {
      pt: ["Reduzi a barreira inicial para criar uma presença digital publicável.", "A arquitetura permite adicionar temas e blocos sem reestruturar o banco a cada evolução."],
      en: ["Lowered the initial barrier to creating a publishable digital presence.", "The architecture allows new themes and blocks without restructuring the database for every evolution."],
    },
    gallery: [
      {
        src: "/cases/pitomba-bio/home.png",
        alt: {
          pt: "Landing page do Pitomba Bio com preview interativo da bio",
          en: "Pitomba Bio landing page with an interactive bio preview",
        },
        caption: {
          pt: "A página apresenta a criação de uma presença digital simples, personalizável e publicável.",
          en: "The page presents a simple, customizable, and publishable digital presence experience.",
        },
      },
    ],
    results: {
      pt: ["Antes: criar uma página exigia configurar várias partes separadas -> Depois: o usuário edita diretamente o resultado final.", "Antes: temas dependiam de alterações estruturais -> Depois: temas passaram a ser registros de catálogo."],
      en: ["Before: creating a page required configuring separate parts -> After: users edit the final result directly.", "Before: themes depended on structural changes -> After: themes became catalog records."],
    },
    links: [{ label: "Live", href: "https://pitomba-bio.vercel.app/" }],
    featured: true,
    seoTitle: "Pitomba Bio | Antonio Gomes",
  },
  {
    slug: "mercantils",
    title: {
      pt: "Mercantils – Operação de vendas para mercados locais",
      en: "Mercantils – Sales operations for local markets",
    },
    cardImage: {
      src: "/cases/mercantils/home.png",
      alt: {
        pt: "Preview da landing page do Mercantils com a jornada de atendimento e operação da loja",
        en: "Mercantils landing page preview showing the store support and operations journey",
      },
    },
    shortDescription: {
      pt: "Ecossistema de atendimento e vendas que transforma conversas no WhatsApp em pedidos organizados para o comerciante.",
      en: "Sales and support ecosystem that turns WhatsApp conversations into organized orders for local merchants.",
    },
    description: {
      pt: "Produto fullstack com Vitrine pública, painel do comerciante, carrinho compartilhado, checkout server-side, Kanban operacional e Agent conversacional integrado ao Gateway.",
      en: "Fullstack product with a public storefront, merchant dashboard, shared cart, server-side checkout, operational Kanban, and a conversational Agent integrated with the Gateway.",
    },
    challenge: {
      pt: "Mercados locais precisavam atender pelo canal que o cliente já usa sem perder contexto, controle do pedido ou visibilidade da operação interna.",
      en: "Local markets needed to serve customers through the channel they already use without losing context, order control, or operational visibility.",
    },
    solution: {
      pt: "Estruturei a separação entre Hub, Agent e Gateway: o cliente conversa por WhatsApp ou Vitrine, o Agent interpreta a intenção e o Hub organiza catálogo, pedido, atendimento e entrega.",
      en: "I structured the separation between Hub, Agent, and Gateway: customers start through WhatsApp or the storefront, the Agent interprets intent, and the Hub organizes catalog, orders, support, and delivery.",
    },
    stack: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL", "Drizzle ORM", "Redis", "Python", "FastAPI", "Go"],
    highlights: {
      pt: ["Vitrine pública com carrinho compartilhado", "Painel com Kanban de pedidos e atendimento", "Agent com Gemini ou Claude via Bedrock", "Outbox, retry, idempotência e DLQ", "Integração desacoplada com WhatsApp/Evolution"],
      en: ["Public storefront with shared cart", "Dashboard with order and support Kanban", "Agent with Gemini or Claude through Bedrock", "Outbox, retries, idempotency, and DLQ", "Decoupled WhatsApp/Evolution integration"],
    },
    architecture: {
      pt: ["Hub Next.js como fonte de verdade operacional", "Agent Python/FastAPI para conversa e ferramentas", "Gateway Go para transporte resiliente", "PostgreSQL, Redis e filas duráveis"],
      en: ["Next.js Hub as the operational source of truth", "Python/FastAPI Agent for conversations and tools", "Go Gateway for resilient transport", "PostgreSQL, Redis, and durable queues"],
    },
    technicalDecisions: {
      pt: ["Separação de responsabilidades entre Hub, Agent e Gateway.", "Stack principal minha: React/Next.js/Node.js/TypeScript. Arquitetura do produto: Go no gateway de mensageria (Pitomba Gateway) e Python/FastAPI no agent (Mercantils Agent) — serviços do Mercantils, não experiência profissional anterior nessas linguagens. Projeto construído com assistência de IA.", "Outbox persistida antes do envio para garantir retry e rastreabilidade.", "Carrinho compartilhado entre WhatsApp e Vitrine sem duplicar a operação."],
      en: ["Clear separation of responsibilities between Hub, Agent, and Gateway.", "My main stack: React/Next.js/Node.js/TypeScript. Product architecture: Go in the messaging gateway (Pitomba Gateway) and Python/FastAPI in the agent (Mercantils Agent) — Mercantils services, not prior professional experience in those languages. Built with AI assistance.", "Persisted outbox before delivery to guarantee retries and traceability.", "Shared cart across WhatsApp and storefront without duplicating operations."],
    },
    impact: {
      pt: ["Conecta atendimento conversacional e operação de loja em um fluxo único.", "Permite que a equipe assuma a conversa sem perder o pedido logístico."],
      en: ["Connects conversational support and store operations in one flow.", "Allows staff to take over conversations without losing the logistics order."],
    },
    gallery: [
      {
        src: "/cases/mercantils/home.png",
        alt: {
          pt: "Landing page do Mercantils com cliente, conversa e operação conectados",
          en: "Mercantils landing page connecting customer, conversation, and operations",
        },
        caption: {
          pt: "Experiência comercial que apresenta a jornada do pedido do WhatsApp ao painel do comerciante.",
          en: "Commercial experience presenting the order journey from WhatsApp to the merchant dashboard.",
        },
      },
    ],
    results: {
      pt: ["Antes: conversa, carrinho e operação ficavam separados -> Depois: o pedido atravessa os canais com contexto compartilhado.", "Antes: falhas no transporte podiam perder mensagens -> Depois: filas, leases e retry tornam o fluxo recuperável."],
      en: ["Before: conversation, cart, and operations were separate -> After: orders move across channels with shared context.", "Before: transport failures could lose messages -> After: queues, leases, and retries make the flow recoverable."],
    },
    links: [{ label: "Live", href: "https://mercantils-landing.vercel.app/" }],
    featured: true,
    seoTitle: "Mercantils | Antonio Gomes",
  },
  {
    slug: "pitomba-gateway",
    title: {
      pt: "Pitomba Gateway – Gateway resiliente de mensagens",
      en: "Pitomba Gateway – Resilient messaging gateway",
    },
    shortDescription: {
      pt: "Gateway Go para ingestão e despacho assíncrono de mensagens com filas duráveis, idempotência e integração com Evolution API.",
      en: "Go gateway for asynchronous message ingestion and dispatch with durable queues, idempotency, and Evolution API integration.",
    },
    description: {
      pt: "Microserviço independente responsável por receber eventos, persistir mensagens e despachar saídas com segurança. O Gateway separa consumidores externos do transporte para que agentes e produtos evoluam sem acoplamento direto à Evolution API.",
      en: "Independent microservice responsible for receiving events, persisting messages, and dispatching outbound messages safely. The Gateway separates external consumers from transport concerns so agents and products can evolve without direct coupling to Evolution API.",
    },
    challenge: {
      pt: "O processamento de mensagens precisava sobreviver a falhas, evitar duplicidade e permitir que consumidores externos assumissem o trabalho sem callbacks síncronos.",
      en: "Message processing needed to survive failures, prevent duplicates, and allow external consumers to take work without synchronous callbacks.",
    },
    solution: {
      pt: "Desenvolvi um serviço Go com SQLite em WAL, filas inbound e outbound, leases para consumo, deduplicação por event_id, retry com backoff, DLQ e autenticação por escopos.",
      en: "I built a Go service with SQLite in WAL mode, inbound and outbound queues, lease-based consumption, event_id deduplication, exponential retries, a DLQ, and scoped authentication.",
    },
    stack: ["Go", "SQLite", "Redis", "Evolution API", "REST", "gRPC", "Docker"],
    highlights: {
      pt: ["Filas inbound e outbound persistidas", "Idempotência e deduplicação duráveis", "Leases para consumidores externos", "Retry com backoff e DLQ após falhas", "Autenticação por tenant, escopo e revogação"],
      en: ["Persisted inbound and outbound queues", "Durable idempotency and deduplication", "Leases for external consumers", "Exponential retry and DLQ after failures", "Tenant-, scope-, and revocation-aware authentication"],
    },
    architecture: {
      pt: ["HTTP nativo em Go sem framework", "SQLite como fonte durável e Redis como memória opcional", "Worker assíncrono para despacho Evolution", "DTO normalizado preservando o payload original"],
      en: ["Native Go HTTP without a framework", "SQLite as durable source and Redis as optional working memory", "Asynchronous worker for Evolution dispatch", "Normalized DTO while preserving the original payload"],
    },
    technicalDecisions: {
      pt: ["SQLite em WAL para manter a fila local simples e resiliente.", "Leases em vez de callbacks síncronos para permitir retry seguro.", "Redis opcional para manter o sistema funcional mesmo sem a camada de memória."],
      en: ["SQLite in WAL mode to keep local queue persistence simple and resilient.", "Leases instead of synchronous callbacks to enable safe retries.", "Optional Redis so the system continues operating without the working-memory layer."],
    },
    impact: {
      pt: ["Separou o transporte de mensagens dos agentes consumidores.", "Criou uma base resiliente para integrações WhatsApp e automações multi-tenant."],
      en: ["Separated message transport from consuming agents.", "Created a resilient foundation for multi-tenant WhatsApp integrations and automations."],
    },
    results: {
      pt: ["Antes: o agente dependia de callbacks e transporte acoplado -> Depois: consumidores assumem mensagens por API autenticada.", "Antes: falhas podiam interromper o fluxo -> Depois: leases, retries e DLQ preservam entrega e rastreabilidade."],
      en: ["Before: the agent depended on callbacks and coupled transport -> After: consumers claim messages through an authenticated API.", "Before: failures could interrupt the flow -> After: leases, retries, and a DLQ preserve delivery and traceability."],
    },
    featured: false,
    seoTitle: "Pitomba Gateway | Antonio Gomes",
  },
  {
    slug: "pitomba-tech-landing",
    title: {
      pt: "Pitomba Tech – Landing institucional",
      en: "Pitomba Tech – Institutional landing page",
    },
    shortDescription: {
      pt: "Landing institucional com narrativa de produtos, origem regional e arquitetura visual inspirada na Serra da Ibiapaba.",
      en: "Institutional landing page combining product narrative, regional identity, and a visual system inspired by the Ibiapaba mountains.",
    },
    description: {
      pt: "Projeto de posicionamento e interface para apresentar a Pitomba Tech como uma empresa de produtos digitais, conectando Pitomba Bio, Mercantils, Ótica Plus e o Gateway.",
      en: "Positioning and interface project presenting Pitomba Tech as a digital product company connecting Pitomba Bio, Mercantils, Ótica Plus, and the Gateway.",
    },
    challenge: {
      pt: "A marca precisava comunicar produtos diferentes sem parecer uma agência genérica ou uma empresa de promessas abstratas.",
      en: "The brand needed to communicate different products without looking like a generic agency or a company built on abstract promises.",
    },
    solution: {
      pt: "Estruturei uma experiência curta com hero, produtos, Gateway, origem da marca e método de construção. A identidade combina verde floresta, âmbar, tipografia editorial, curvas topográficas e diagramas de conexão.",
      en: "I structured a focused experience with a hero, products, Gateway, brand origin, and working method. The identity combines forest green, amber, editorial typography, topographic curves, and connection diagrams.",
    },
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Framer Motion", "SVG"],
    highlights: {
      pt: ["Narrativa de empresa de produtos digitais", "Sistema visual inspirado na serra", "Composição responsiva com movimento reduzido", "Componentes de marca e diagramas em SVG"],
      en: ["Digital product company narrative", "Mountain-inspired visual system", "Responsive composition with reduced-motion support", "Brand components and SVG diagrams"],
    },
    architecture: {
      pt: ["Next.js App Router com composição server-side", "Copy multilíngue centralizado", "Componentes visuais reutilizáveis", "CSS e SVG para atmosfera e diagramas leves"],
      en: ["Next.js App Router with server-side composition", "Centralized multilingual copy", "Reusable visual components", "CSS and SVG for lightweight atmosphere and diagrams"],
    },
    technicalDecisions: {
      pt: ["SVG e CSS em vez de imagens decorativas pesadas para manter o relevo escalável e leve.", "Narrativa organizada em produtos e infraestrutura para tornar o papel do Gateway compreensível."],
      en: ["SVG and CSS instead of heavy decorative images to keep the terrain scalable and lightweight.", "Narrative organized around products and infrastructure to make the Gateway's role understandable."],
    },
    impact: {
      pt: ["Transformou uma coleção de projetos em uma narrativa única de produto e tecnologia."],
      en: ["Turned a collection of projects into one coherent product and technology narrative."],
    },
    links: [{ label: "Live", href: "https://pitomba-landing.vercel.app" }],
    featured: false,
    seoTitle: "Pitomba Tech Landing | Antonio Gomes",
  },
  {
    slug: "ong-tudo-por-amor",
    title: {
      pt: "ONG Tudo por Amor",
      en: "ONG Tudo por Amor",
    },
    mainCase: true,
    cardImage: {
      src: "/cases/ong/video-ong-tudo-por-amor.mp4",
      type: "video",
      poster: "/cases/ong/home.png",
      alt: {
        pt: "Vídeo de destaque do projeto ONG Tudo por Amor",
        en: "Featured video for ONG Tudo por Amor project",
      },
    },
    shortDescription: {
      pt: "Site institucional para ONG com CMS headless, SEO técnico e atualização sem depender de deploy.",
      en: "Institutional website for an NGO with a headless CMS, technical SEO, and content updates without deployment dependency.",
    },
    description: {
      pt: `Projeto institucional desenvolvido com Next.js 16 e Sanity CMS para centralizar adoção, transparência financeira e comunicação da ONG.
A solução foi pensada para facilitar o dia a dia da equipe, melhorar a presença orgânica e dar mais consistência à publicação de conteúdo.`,
      en: `Institutional project built with Next.js 16 and Sanity CMS to centralize adoption, financial transparency, and the NGO's communication.
The solution was designed to make content operations easier for the team, improve organic presence, and bring more consistency to publishing.`,
    },
    challenge: {
      pt: `O conteúdo institucional estava disperso, a publicação dependia de suporte técnico e a área de transparência não tinha uma estrutura clara.
Isso dificultava atualização, prestação de contas e consistência de SEO.`,
      en: `Institutional content was fragmented, publishing depended on technical support, and the transparency area lacked a clear structure.
That made updates, accountability, and SEO consistency harder than they should be.`,
    },
    solution: {
      pt: `Desenvolvi uma arquitetura headless com Next.js + Sanity para que a equipe pudesse publicar e atualizar conteúdo sem depender de deploy.
Estruturei rotas dinâmicas para adoção, notícias e relatórios, com ISR, revalidação por webhook, sitemap e dados estruturados.
O resultado foi um fluxo editorial mais simples, rápido e sustentável.`,
      en: `I built a headless architecture with Next.js + Sanity so the team could publish and update content without depending on deploys.
I structured dynamic routes for adoption, news, and reports, with ISR, webhook revalidation, sitemap generation, and structured data.
The result was a simpler, faster, and more sustainable editorial workflow.`,
    },
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Sanity CMS",
      "Tailwind CSS",
      "Vercel",
    ],
    highlights: {
      pt: [
        "Arquitetura com CMS headless",
        "Server Components + ISR",
        "Revalidação sob demanda via webhook",
        "Geração dinâmica de sitemap",
        "SEO com dados estruturados (JSON-LD)",
      ],
      en: [
        "Headless CMS architecture",
        "Server Components + ISR",
        "On-demand revalidation via webhook",
        "Dynamic sitemap generation",
        "SEO with structured data (JSON-LD)",
      ],
    },
    architecture: {
      pt: [
        "Next.js App Router com Server Components",
        "Integração com Sanity Content Lake",
        "Invalidação de cache baseada em webhook",
        "Rotas dinâmicas para adoção, notícias e relatórios",
      ],
      en: [
        "Next.js App Router with Server Components",
        "Sanity Content Lake integration",
        "Webhook-based cache invalidation",
        "Dynamic routes for adoption, news and reports",
      ],
    },
    technicalDecisions: {
      pt: [
        "Escolhi CMS headless em vez de conteúdo hardcoded no código para dar autonomia editorial sem depender de deploy.",
        "Escolhi ISR + revalidação sob demanda em vez de SSR em todas as requisições para equilibrar performance e atualização rápida.",
        "Escolhi SEO centralizado (JSON-LD + sitemap dinâmico) em vez de configuração manual por página para reduzir inconsistência de indexação.",
      ],
      en: [
        "I chose a headless CMS instead of hardcoded content to enable editorial autonomy without deployments.",
        "I chose ISR + on-demand revalidation instead of full SSR to balance speed and content freshness.",
        "I chose centralized SEO (JSON-LD + dynamic sitemap) instead of manual per-page setup to reduce indexing inconsistency.",
      ],
    },
    impact: {
      pt: [
        "Autonomia editorial para equipe da ONG com atualização sem deploy.",
        "ISR + revalidação por webhook para conteúdo atualizado com boa performance.",
      ],
      en: [
        "Enabled editorial autonomy for NGO staff without deploy dependency.",
        "ISR + webhook revalidation kept content fresh with stable performance.",
      ],
    },
    gallery: [
      {
        src: "/cases/ong/overview.svg",
        alt: {
          pt: "Visão institucional da plataforma ONG Tudo por Amor",
          en: "Institutional overview for ONG Tudo por Amor platform",
        },
        caption: {
          pt: "Página institucional com conteúdo dinâmico e navegação orientada à adoção.",
          en: "Institutional page with dynamic content and adoption-focused navigation.",
        },
      },
      {
        src: "/cases/ong/adocao.svg",
        alt: {
          pt: "Fluxo de adoção com listagem dinâmica de animais",
          en: "Adoption flow with dynamic animal listings",
        },
        caption: {
          pt: "Rotas dinâmicas para jornada de adoção e atualização editorial rápida.",
          en: "Dynamic routes for the adoption journey and fast editorial updates.",
        },
      },
      {
        src: "/cases/ong/transparencia.svg",
        alt: {
          pt: "Página de transparência financeira com estrutura organizada",
          en: "Financial transparency page with structured information",
        },
        caption: {
          pt: "Transparência financeira com estrutura clara para prestação de contas.",
          en: "Financial transparency with clear accountability structure.",
        },
      },
      {
        src: "/cases/ong/cms.svg",
        alt: {
          pt: "Fluxo de publicação no CMS utilizado pela ONG",
          en: "CMS publishing workflow used by NGO staff",
        },
        caption: {
          pt: "Autonomia editorial: equipe da ONG publica e atualiza sem depender de deploy.",
          en: "Editorial autonomy: NGO staff publishes and updates without deploy dependency.",
        },
      },
    ],
    metrics: [
      {
        label: { pt: "Lighthouse", en: "Lighthouse" },
        value: {
          pt: "Mobile: [preencher] | Desktop: [preencher]",
          en: "Mobile: [fill] | Desktop: [fill]",
        },
      },
      {
        label: { pt: "Tempo de publicação", en: "Publishing time" },
        value: {
          pt: "Antes: [preencher] -> Depois: [preencher]",
          en: "Before: [fill] -> After: [fill]",
        },
      },
      {
        label: { pt: "SEO / Google Search Console", en: "SEO / Google Search Console" },
        value: {
          pt: "Impressões: [preencher] | Cliques: [preencher] | CTR: [preencher]",
          en: "Impressions: [fill] | Clicks: [fill] | CTR: [fill]",
        },
      },
    ],
    results: {
      pt: [
        "Antes: atualizar conteúdo dependia de suporte técnico -> Depois: equipe da ONG publica com autonomia no CMS.",
        "Antes: transparência financeira era fragmentada -> Depois: relatórios e páginas ficaram organizados em uma estrutura única.",
        "Antes: publicar e atualizar conteúdo era mais lento -> Depois: ISR + revalidação seletiva deixaram a entrega mais ágil e previsível.",
      ],
      en: [
        "Before: content updates depended on technical support -> After: the NGO team could publish autonomously in the CMS.",
        "Before: financial transparency was fragmented -> After: reports and pages were organized into a single clear structure.",
        "Before: publishing and updating content was slower -> After: ISR + selective revalidation made delivery faster and more predictable.",
      ],
    },
    links: [
      {
        label: "Live",
        href: "https://www.ongtudoporamor.org.br/",
      },
      {
        label: "Repo",
        href: "https://github.com/carlossb",
      },
    ],
    featured: true,
    seoTitle: "ONG Tudo por Amor | Antonio Gomes",
  },
  {
    slug: "digital-net-telecom",
    title: {
      pt: "Digital.Net Telecom – Landing comercial para provedor",
      en: "Digital.Net Telecom – Commercial landing page for an ISP",
    },
    featured: false,
    cardImage: {
      src: "/cases/digital-net-telecom/home-v2.png",
      alt: {
        pt: "Nova tela inicial da Digital.Net Telecom com oferta de fibra e TV por assinatura",
        en: "New Digital.Net Telecom home screen with fiber and subscription TV offers",
      },
    },
    shortDescription: {
      pt: "Landing pública para provedor regional, centrada em planos, cobertura e atendimento local.",
      en: "A public landing page for a regional ISP, focused on plans, coverage, and local support.",
    },
    description: {
      pt: `Nova experiência pública da Digital.Net Telecom, independente da landing anterior e desenhada para conduzir o visitante por planos, benefícios, cobertura e atendimento.
A entrega combina uma direção visual mais editorial com conteúdo estruturado e chamadas diretas para WhatsApp, mantendo a base preparada para futuras integrações comerciais.`,
      en: `A new public experience for Digital.Net Telecom, independent from the previous landing and designed to guide visitors through plans, benefits, coverage, and support.
The delivery combines a more editorial visual direction with structured content and direct WhatsApp calls to action, while keeping the foundation ready for future commercial integrations.`,
    },
    challenge: {
      pt: `A experiência anterior precisava de uma jornada comercial mais direta e coerente com um provedor regional.
O desafio era comunicar oferta, cobertura e suporte sem transformar a primeira visita em um painel operacional cheio de ruído.`,
      en: `The previous experience needed a more direct commercial journey aligned with a regional ISP.
The challenge was to communicate offers, coverage, and support without turning the first visit into a noisy operational dashboard.`,
    },
    solution: {
      pt: `Construí uma landing independente em Next.js, composta por seções reutilizáveis para hero, planos, benefícios, depoimentos, cobertura, FAQ e contato.
O conteúdo pode vir do Notion com cache e fallback local, enquanto os fluxos interativos — slider, menu, FAQ e consulta de CEP — permanecem leves e orientados à conversão.`,
      en: `I built an independent Next.js landing page composed of reusable sections for the hero, plans, benefits, testimonials, coverage, FAQ, and contact.
Content can come from Notion with caching and a local fallback, while interactive flows — slider, menu, FAQ, and CEP lookup — remain lightweight and conversion-oriented.`,
    },
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Notion API",
      "Lucide React",
    ],
    architecture: {
      pt: [
        "Landing independente com App Router",
        "Composição por componentes e seções reutilizáveis",
        "Conteúdo opcional via Notion com fallback local",
        "Cache server-side com revalidação periódica",
        "Interações client-side isoladas por jornada",
      ],
      en: [
        "Independent landing built with the App Router",
        "Composition through reusable components and sections",
        "Optional Notion content with a local fallback",
        "Server-side cache with periodic revalidation",
        "Client-side interactions isolated by journey",
      ],
    },
    technicalDecisions: {
      pt: [
        "Separei a v2 da landing anterior para evoluir a direção comercial e visual sem carregar dependências da experiência antiga.",
        "Usei Notion como fonte opcional de conteúdo, com fallback local para a página continuar disponível mesmo sem CMS configurado.",
        "Mantive a consulta de cobertura simples e progressiva: validação de CEP no cliente e encaminhamento contextual para WhatsApp.",
        "Priorizei semântica, foco nativo e redução de movimento para equilibrar conversão, acessibilidade e leveza.",
      ],
      en: [
        "I separated v2 from the previous landing to evolve the commercial and visual direction without carrying the old experience's dependencies.",
        "I used Notion as an optional content source with a local fallback so the page remains available without a configured CMS.",
        "I kept the coverage journey progressive: CEP validation in the client followed by contextual handoff to WhatsApp.",
        "I prioritized semantics, native focus, and reduced motion to balance conversion, accessibility, and speed.",
      ],
    },
    highlights: {
      pt: [
        "Hero com narrativa por contexto de uso",
        "Planos, benefícios e cobertura em uma jornada única",
        "CTAs diretos para WhatsApp e consulta de cobertura",
        "Conteúdo editável via Notion sem acoplar a apresentação ao CMS",
        "Experiência responsiva com acessibilidade e reduced motion",
      ],
      en: [
        "Hero narrative organized by use case",
        "Plans, benefits, and coverage in one journey",
        "Direct CTAs for WhatsApp and coverage lookup",
        "Editable Notion content without coupling presentation to the CMS",
        "Responsive experience with accessibility and reduced motion",
      ],
    },
    impact: {
      pt: [
        "Proposta comercial mais clara na primeira visita",
        "Menos ruído entre oferta, cobertura e atendimento",
        "Base leve para conectar CMS, leads e páginas de suporte depois",
      ],
      en: [
        "Clearer commercial proposition on the first visit",
        "Less noise between offer, coverage, and support",
        "A lightweight foundation for future CMS, lead, and support-page integrations",
      ],
    },
    gallery: [
      {
        src: "/cases/digital-net-telecom/home-v2.png",
        alt: {
          pt: "Nova landing page da Digital.Net Telecom",
          en: "New Digital.Net Telecom landing page",
        },
        caption: {
          pt: "Nova experiência comercial com foco em planos, benefícios e cobertura.",
          en: "New commercial experience focused on plans, benefits, and coverage.",
        },
      },
    ],
    results: {
      pt: [
        "Antes: a proposta comercial estava apoiada na experiência anterior -> Depois: uma landing independente passou a organizar a jornada por planos, cobertura e atendimento.",
        "Antes: o conteúdo dependia de uma estrutura rígida -> Depois: a combinação entre Notion e fallback local permite evoluir as informações sem comprometer a disponibilidade.",
        "Antes: a primeira visita tinha mais caminhos dispersos -> Depois: CTAs e seções conduzem o visitante até a consulta de cobertura ou o WhatsApp.",
      ],
      en: [
        "Before: the commercial proposition relied on the previous experience -> After: an independent landing page organized the journey around plans, coverage, and support.",
        "Before: content depended on a rigid structure -> After: Notion plus a local fallback allows information to evolve without compromising availability.",
        "Before: the first visit had more scattered paths -> After: CTAs and sections guide visitors toward coverage lookup or WhatsApp.",
      ],
    },
    links: [
      {
        label: "Live",
        href: "https://digital-net-landing-v2.vercel.app/",
      },
      {
        label: "Repo",
        href: "https://github.com/carlossb",
      },
    ],
    seoTitle: "Digital.Net Telecom | Antonio Gomes",
  },
  {
    slug: "provedor-connect",
    title: {
      pt: "Provedor Connect – Plataforma ISP com Integração SGP",
      en: "Provedor Connect – ISP platform with SGP integration",
    },
    featured: true,
    cardImage: {
      src: "/cases/provedor-connect/home.png",
      alt: {
        pt: "Tela inicial do projeto Provedor Connect",
        en: "Provedor Connect home screen",
      },
    },
    shortDescription: {
      pt: "Produto fullstack para ISP com autoatendimento, painel admin e integração SGP desacoplada.",
      en: "Fullstack ISP product with self-service, admin dashboard, and decoupled SGP integrations.",
    },
    description: {
      pt: `Produto fullstack criado para um provedor regional, reunindo landing pages comerciais, área do cliente e painel administrativo na mesma experiência.
O ponto central do projeto foi desacoplar a integração com SGPs para reduzir custo de manutenção e facilitar evolução do produto.`,
      en: `Fullstack product built for a regional ISP, combining commercial landing pages, a customer portal, and an admin dashboard in the same experience.
The core challenge was to decouple SGP integrations to reduce maintenance cost and make product evolution easier.`,
    },
    challenge: {
      pt: `A operação dependia de fluxos separados para área comercial, autoatendimento e gestão interna.
Além disso, cada integração com SGP aumentava acoplamento e custo de manutenção.`,
      en: `The operation relied on separate flows for the commercial area, self-service, and internal management.
On top of that, each SGP integration increased coupling and maintenance cost.`,
    },
    solution: {
      pt: `Desenvolvi uma plataforma fullstack com portal do cliente, painel administrativo e uma camada de drivers SGP desacoplada.
Implementei autenticação JWT HttpOnly, validações de entrada e fallback com mock driver para desenvolvimento local.
Assim, o produto passou a integrar múltiplos SGPs sem reescrever o núcleo da aplicação.`,
      en: `I built a fullstack platform with a customer portal, admin dashboard, and a decoupled SGP driver layer.
I implemented HttpOnly JWT authentication, input validation, and a mock-driver fallback for local development.
That allowed the product to support multiple SGP providers without rewriting the application core.`,
    },
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "React Hook Form",
      "Zod",
      "JWT (jose)",
      "bcryptjs",
    ],
    architecture: {
      pt: [
        "Arquitetura fullstack com App Router",
        "Server Actions + API Routes",
        "Estrutura modular baseada em domínio",
        "Camada de drivers SGP desacoplada",
        "Autenticação JWT HttpOnly",
      ],
      en: [
        "App Router fullstack architecture",
        "Server Actions + API Routes",
        "Domain-based modular structure",
        "Decoupled SGP driver layer",
        "JWT HttpOnly authentication",
      ],
    },
    technicalDecisions: {
      pt: [
        "Escolhi camada de drivers SGP em vez de integração direta por fornecedor para reduzir acoplamento externo.",
        "Escolhi JWT HttpOnly em vez de token exposto no cliente para reforçar segurança de sessão administrativa.",
        "Escolhi fallback com mock driver em vez de bloquear ambiente local sem SGP para acelerar desenvolvimento e testes.",
      ],
      en: [
        "I chose an SGP driver layer instead of direct provider coupling to keep integrations sustainable.",
        "I chose HttpOnly JWT sessions instead of client-exposed tokens to strengthen admin security.",
        "I chose mock-driver fallback instead of blocking local environments without SGP access to speed up development and testing.",
      ],
    },
    highlights: {
      pt: [
        "Integração SGP com múltiplos provedores",
        "Portal de autoatendimento para cliente",
        "Gestão dinâmica de conteúdo",
        "Autenticação administrativa segura",
        "Driver mock para fallback em desenvolvimento",
      ],
      en: [
        "Multi-provider SGP integration",
        "Self-service customer portal",
        "Dynamic content management",
        "Secure admin authentication",
        "Mock driver for development fallback",
      ],
    },
    impact: {
      pt: [
        "Operação digital do ISP unificada",
        "Redução de demanda de suporte via autoatendimento",
        "Menor acoplamento com sistemas externos",
      ],
      en: [
        "Unified digital operations for ISP",
        "Reduced support demand via self-service",
        "Lower coupling with external systems",
      ],
    },
    gallery: [
      {
        src: "/cases/provedor-connect/overview.png",
        alt: {
          pt: "Visão geral da plataforma Provedor Connect",
          en: "Provedor Connect platform overview",
        },
        caption: {
          pt: "Landing comercial e jornada de autoatendimento para clientes ISP.",
          en: "Commercial landing and customer self-service journey for ISP.",
        },
      },
      {
        src: "/cases/provedor-connect/flow.png",
        alt: {
          pt: "Fluxo de integração SGP na Provedor Connect",
          en: "Provedor Connect SGP integration flow",
        },
        caption: {
          pt: "Camada de drivers desacoplada para integração com múltiplos SGPs.",
          en: "Decoupled driver layer for multi-SGP integration.",
        },
      },
      {
        src: "/cases/provedor-connect/admin.png",
        alt: {
          pt: "Painel administrativo da Provedor Connect",
          en: "Provedor Connect admin dashboard",
        },
        caption: {
          pt: "Painel para operação e autenticação segura com contexto administrativo.",
          en: "Dashboard for operations and secure admin authentication.",
        },
      },
    ],
    metrics: [
      {
        label: { pt: "Lighthouse", en: "Lighthouse" },
        value: {
          pt: "Mobile: [preencher] | Desktop: [preencher]",
          en: "Mobile: [fill] | Desktop: [fill]",
        },
      },
      {
        label: { pt: "Tempo de publicação", en: "Publishing time" },
        value: {
          pt: "Antes: [preencher] -> Depois: [preencher]",
          en: "Before: [fill] -> After: [fill]",
        },
      },
      {
        label: { pt: "SEO / Google Search Console", en: "SEO / Google Search Console" },
        value: {
          pt: "Impressões: [preencher] | Cliques: [preencher] | CTR: [preencher]",
          en: "Impressions: [fill] | Clicks: [fill] | CTR: [fill]",
        },
      },
    ],
    results: {
      pt: [
        "Antes: comercial, autoatendimento e backoffice rodavam separados -> Depois: a operação foi unificada em uma única aplicação.",
        "Antes: o suporte manual carregava mais fricção -> Depois: o portal de autoatendimento reduziu parte desse trabalho operacional.",
        "Antes: cada novo SGP exigia acoplamento direto -> Depois: a camada de drivers deixou a integração mais sustentável.",
      ],
      en: [
        "Before: commercial, self-service, and backoffice flows ran separately -> After: operations were unified in one application.",
        "Before: manual support carried more friction -> After: the self-service portal reduced part of that operational workload.",
        "Before: each new SGP required direct coupling -> After: the driver layer made integrations more sustainable.",
      ],
    },
    links: [
      {
        label: "Live",
        href: "https://provedor-connect-sand.vercel.app/",
      },
      {
        label: "Repo",
        href: "https://github.com/carlossb",
      },
    ],
    seoTitle: "Provedor Connect | Antonio Gomes",
  },
  {
    slug: "otica-plus",
    title: {
      pt: "ÓticaPlus – A ficha da ótica, sem papel",
      en: "ÓticaPlus – The optical shop record, without paper",
    },
    cardImage: {
      src: "/cases/otica-plus/balcao-desktop-v2.png",
      alt: {
        pt: "Balcão do ÓticaPlus: fila de atendimentos com o próximo passo de cada ficha",
        en: "ÓticaPlus counter: service queue with the next step of each record",
      },
    },
    shortDescription: {
      pt: "Nova versão fechada: ficha digital que substitui a ficha de papel da ótica — nasce na compra, acompanha produção, entrega, carnê e garantia, com um único saldo verdadeiro em todas as telas.",
      en: "New closed version: a digital record that replaces the optical shop's paper card — born at purchase, it follows production, delivery, installments, and warranty, with one true balance on every screen.",
    },
    description: {
      pt: `Produto próprio, ainda sem usuários reais em produção. A nova versão foi fechada em torno de uma ideia simples: a ficha de papel que toda ótica conhece, digitalizada sem virar um ERP genérico. A ficha nasce na compra do óculos e só termina quando o cliente quita ou a garantia acaba.
No caminho, ela carrega receita, armação e lente, etapa de produção, entrega, pagamentos e carnê — e o saldo é calculado uma única vez no backend, então nenhuma tela discorda da outra sobre quanto o cliente ainda deve.`,
      en: `Own product, not yet with real users in production. The new version was closed around a simple idea: the paper record every optical shop knows, digitized without becoming a generic ERP. The record is born when the glasses are bought and only ends when the customer pays it off or the warranty expires.
Along the way it carries the prescription, frame and lenses, production stage, delivery, payments, and installments — and the balance is computed once in the backend, so no screen disagrees with another about how much the customer still owes.`,
    },
    challenge: {
      pt: `Na ficha de papel, o saldo vive de anotação em anotação: entrada, parcelas, desconto e entrega com valor em aberto dependem da memória de quem atende. Na versão anterior do sistema, telas diferentes chegaram a mostrar saldos diferentes para a mesma venda — o tipo de erro que destrói a confiança do dono da ótica no número.
O desafio da nova versão foi subtrair: menos módulos genéricos, um fluxo que o atendente entende em segundos e uma única verdade para o dinheiro.`,
      en: `On the paper card, the balance lives from note to note: down payment, installments, discounts, and delivery with an open balance depend on the attendant's memory. In the system's previous version, different screens showed different balances for the same sale — the kind of error that destroys the shop owner's trust in the number.
The new version's challenge was subtraction: fewer generic modules, a flow the attendant understands in seconds, and a single truth for the money.`,
    },
    solution: {
      pt: `Reestruturei o domínio em torno da ficha: o backend é a única fonte de verdade para total, pagamentos e saldo; o front apenas espelha esse número, sem recalcular nada por conta própria. Cada pagamento é um registro próprio (entrada é o primeiro pagamento; pagamento misto vira mais de um registro; estorno é um registro negativo, nunca uma exclusão) e "quitado" só existe quando o saldo é zero.
A entrega com saldo em aberto exige confirmação explícita mostrando o valor, a receita preserva o sinal do grau, e OCR/voz entram como atalhos de captura da receita — chamariz de entrada, não o centro do produto.`,
      en: `I restructured the domain around the record: the backend is the single source of truth for total, payments, and balance; the frontend only mirrors that number and never recomputes anything on its own. Each payment is its own record (the down payment is the first payment; a mixed payment becomes multiple records; a reversal is a negative record, never a deletion), and "paid off" only exists when the balance is zero.
Delivery with an open balance requires explicit confirmation showing the amount, the prescription preserves the sign of the lens power, and OCR/voice work as capture shortcuts for the prescription — an entry hook, not the product's center.`,
    },
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Drizzle ORM",
      "PostgreSQL",
      "NextAuth",
      "Zustand",
      "Supabase",
      "WhatsApp Agent",
    ],
    architecture: {
      pt: [
        "Monólito modular em Next.js App Router",
        "Backend como única fonte de verdade para total, pagamentos e saldo",
        "Front como espelho: nenhuma tela calcula saldo por conta própria",
        "Pagamentos como registros imutáveis; estorno é registro negativo",
        "OCR/voz como camada de captura, separada do núcleo financeiro",
      ],
      en: [
        "Modular monolith on Next.js App Router",
        "Backend as the single source of truth for total, payments, and balance",
        "Frontend as a mirror: no screen computes the balance on its own",
        "Payments as immutable records; a reversal is a negative record",
        "OCR/voice as a capture layer, separate from the financial core",
      ],
    },
    technicalDecisions: {
      pt: [
        "Subtração antes de adição: a nova versão cortou o que não servia à ficha, em vez de empilhar módulos de ERP genérico.",
        "Saldo derivado de registros de pagamento, nunca um campo editável que telas diferentes possam dessincronizar.",
        "OCR/voz preservados como chamariz de captura, em trilha separada do núcleo — atalho de entrada, não dependência do fluxo.",
      ],
      en: [
        "Subtraction before addition: the new version cut what did not serve the record instead of stacking generic ERP modules.",
        "Balance derived from payment records, never an editable field that different screens can desync.",
        "OCR/voice kept as a capture hook on a separate track from the core — an entry shortcut, not a flow dependency.",
      ],
    },
    highlights: {
      pt: [
        "Ficha digital do nascimento à quitação ou fim da garantia",
        "Saldo único calculado no backend — nenhuma tela recalcula",
        "Carnê e pagamentos como registros próprios, com estorno rastreável",
        "Entrega com saldo em aberto só com confirmação explícita do valor",
        "OCR e voz como atalhos de captura da receita",
      ],
      en: [
        "Digital record from purchase to payoff or warranty end",
        "Single balance computed in the backend — no screen recomputes it",
        "Installments and payments as their own records, with traceable reversals",
        "Delivery with an open balance only with explicit amount confirmation",
        "OCR and voice as prescription capture shortcuts",
      ],
    },
    impact: {
      pt: [
        "O número em que o dono da ótica confia é o mesmo em qualquer tela",
        "A ficha acompanha o cliente até quitar ou a garantia acabar, sem papel perdido",
        "Atendente faz só o trabalho humano; o sistema carrega o resto do fluxo",
      ],
      en: [
        "The number the shop owner trusts is the same on every screen",
        "The record follows the customer until payoff or warranty end, with no lost paper",
        "The attendant does only the human work; the system carries the rest of the flow",
      ],
    },
    gallery: [
      {
        src: "/cases/otica-plus/balcao-desktop-v2.png",
        alt: {
          pt: "Balcão do ÓticaPlus com atendimentos em andamento ordenados por prioridade",
          en: "ÓticaPlus counter with ongoing services ordered by priority",
        },
        caption: {
          pt: "O Balcão (dados de teste): fila de trabalho com o próximo passo de cada ficha primeiro — quem está pronto, quem deve, quem espera receita.",
          en: "The Counter (test data): a work queue with each record's next step first — who is ready, who owes, who awaits a prescription.",
        },
      },
      {
        src: "/cases/otica-plus/painel-desktop-v2.png",
        alt: {
          pt: "Painel do ÓticaPlus com fichas esperando, valor a receber e fila inteligente",
          en: "ÓticaPlus dashboard with waiting records, amount receivable, and smart queue",
        },
        caption: {
          pt: "Painel do dono: fichas esperando, quanto tem a receber e a fila inteligente do que merece atenção hoje.",
          en: "Owner dashboard: waiting records, how much is receivable, and the smart queue of what deserves attention today.",
        },
      },
      {
        src: "/cases/otica-plus/nova-ficha-busca-desktop-v2.png",
        alt: {
          pt: "Nova ficha começando pela busca do cliente por nome, CPF, telefone ou voz",
          en: "New record starting with customer search by name, ID, phone, or voice",
        },
        caption: {
          pt: "Nova ficha começa buscando o cliente — por nome, CPF, telefone ou falando o nome — ou atendendo um cliente novo em branco.",
          en: "A new record starts by finding the customer — by name, ID, phone, or speaking the name — or serving a new customer from scratch.",
        },
      },
      {
        src: "/cases/otica-plus/nova-ficha-cliente-desktop-v2.png",
        alt: {
          pt: "Dados do cliente editados direto na ficha, sem cadastro separado",
          en: "Customer details edited directly on the record, with no separate registration",
        },
        caption: {
          pt: "Dados do cliente na própria ficha: nome e WhatsApp editados ali mesmo, sem tela de cadastro separada.",
          en: "Customer details on the record itself: name and WhatsApp edited right there, with no separate registration screen.",
        },
      },
      {
        src: "/cases/otica-plus/nova-ficha-compra-desktop-v2.png",
        alt: {
          pt: "Etapa O que comprou da nova ficha, com armação e lentes",
          en: "What they bought step of the new record, with frame and lenses",
        },
        caption: {
          pt: "Montagem da ficha em três perguntas — a primeira: o que comprou? Armação, lentes e tipo de atendimento.",
          en: "Building the record in three questions — the first: what did they buy? Frame, lenses, and service type.",
        },
      },
      {
        src: "/cases/otica-plus/nova-ficha-receita-desktop-v2.png",
        alt: {
          pt: "Receita óptica na ficha, com opção de fotografar pelo celular",
          en: "Optical prescription on the record, with an option to photograph it by phone",
        },
        caption: {
          pt: "Receita óptica dentro da ficha: OD/OE com esférico, cilíndrico, eixo e DNP — ou fotografar a receita pelo celular e preencher automático.",
          en: "Optical prescription inside the record: OD/OS with sphere, cylinder, axis, and PD — or photograph the prescription by phone and fill it automatically.",
        },
      },
      {
        src: "/cases/otica-plus/nova-ficha-valor-desktop-v2.png",
        alt: {
          pt: "Etapa Quanto é da nova ficha, com total e valor já pago",
          en: "How much step of the new record, with total and amount already paid",
        },
        caption: {
          pt: "Segunda pergunta: quanto é? Total, entrada e saldo nascem dos itens da ficha, sem conta de cabeça.",
          en: "Second question: how much? Total, down payment, and balance come from the record's items, with no mental math.",
        },
      },
      {
        src: "/cases/otica-plus/nova-ficha-pagamento-desktop-v2.png",
        alt: {
          pt: "Etapa Como paga da nova ficha, com status, origem das peças e carnê",
          en: "How they pay step of the new record, with status, parts origin, and installment book",
        },
        caption: {
          pt: "Terceira pergunta: como paga? Status da ficha, origem da armação e da lente, produção, prazo e carnê se precisar.",
          en: "Third question: how do they pay? Record status, frame and lens origin, production, deadline, and installment book if needed.",
        },
      },
      {
        src: "/cases/otica-plus/ficha-cliente-desktop-v2.png",
        alt: {
          pt: "Ficha da cliente no ÓticaPlus com ficha ativa pronta para retirada",
          en: "Customer record in ÓticaPlus with an active record ready for pickup",
        },
        caption: {
          pt: "A ficha da cliente (dados de teste): ficha ativa, etapa de produção e status em uma tela só.",
          en: "The customer record (test data): active record, production stage, and status on a single screen.",
        },
      },
      {
        src: "/cases/otica-plus/saldo-carne-desktop-v2.png",
        alt: {
          pt: "Saldo devedor único da ficha e parcelas pendentes do carnê",
          en: "Single outstanding balance of the record and pending installments",
        },
        caption: {
          pt: "Um único saldo verdadeiro: R$ 495,87 em 3 parcelas pendentes, calculado no backend e igual em qualquer tela.",
          en: "One true balance: R$ 495.87 across 3 pending installments, computed in the backend and identical on every screen.",
        },
      },
      {
        src: "/cases/otica-plus/receber-parcela-desktop-v2.png",
        alt: {
          pt: "Receber pagamento de parcela do carnê com valor parcial",
          en: "Receiving an installment payment with a partial amount",
        },
        caption: {
          pt: "Receber parcela em um fluxo só: parcela vencida, forma de pagamento e valor parcial, sem recalcular saldo na tela.",
          en: "Receiving an installment in a single flow: overdue installment, payment method, and partial amount, with no balance recomputed on screen.",
        },
      },
    ],
    results: {
      pt: [
        "Antes: a mesma venda mostrava saldos diferentes em telas diferentes -> Depois: um único saldo, calculado no backend e espelhado no front.",
        "Antes: a ficha de papel dependia de anotação e memória -> Depois: a ficha digital nasce na compra e só fecha na quitação ou no fim da garantia.",
        "Antes: entregar com valor em aberto era ambíguo -> Depois: a entrega exige confirmação explícita do saldo restante.",
      ],
      en: [
        "Before: the same sale showed different balances on different screens -> After: one balance, computed in the backend and mirrored in the frontend.",
        "Before: the paper card depended on notes and memory -> After: the digital record is born at purchase and only closes at payoff or warranty end.",
        "Before: delivering with an open amount was ambiguous -> After: delivery requires explicit confirmation of the remaining balance.",
      ],
    },
    links: [
      {
        label: "Live",
        href: "https://otica-plus-app.vercel.app",
      },
    ],
    featured: true,
    seoTitle: "ÓticaPlus | Antonio Gomes",
  },
  {
    slug: "gordo-construcoes",
    title: {
      pt: "Gordo Construções – Plataforma Imobiliária Fullstack",
      en: "Gordo Construções – Full-stack real estate platform",
    },
    featured: true,
    cardImage: {
      src: "/cases/gordo-construcoes/home.png",
      alt: {
        pt: "Tela inicial do projeto Gordo Construções",
        en: "Gordo Construções home screen",
      },
    },
    shortDescription: {
      pt: "Plataforma imobiliária fullstack com catálogo público, leads e painel admin na mesma operação.",
      en: "Fullstack real estate platform with public catalog, lead capture, and admin management in the same operation.",
    },
    description: {
      pt: `Plataforma fullstack criada para organizar a operação digital de uma imobiliária, do catálogo público à gestão interna dos imóveis.
O projeto reúne site institucional, filtros, SEO por imóvel, captação de leads e painel autenticado em um só fluxo.`,
      en: `Fullstack platform built to organize a real estate business from the public catalog to internal property management.
It brings together the institutional website, filters, SEO per property, lead capture, and an authenticated dashboard in a single flow.`,
    },
    challenge: {
      pt: `A operação tinha pouca organização de catálogo, geração manual de leads e baixa rastreabilidade.
Além disso, havia risco de inconsistência entre o site público e a administração interna dos imóveis.`,
      en: `The operation had weak catalog organization, manual lead handling, and low traceability.
There was also a risk of inconsistency between the public website and internal property management.`,
    },
    solution: {
      pt: `Construí uma plataforma fullstack com catálogo público filtrável e painel autenticado para gestão de imóveis.
Implementei RBAC via middleware, validações condicionais na API de leads e metadata dinâmica por propriedade.
Também estruturei mídia em nuvem e rotinas com ISR para equilibrar SEO, velocidade e atualização.`,
      en: `I built a fullstack platform with a filterable public catalog and an authenticated dashboard for property management.
I implemented middleware-based RBAC, conditional validation in the lead API, and dynamic metadata per property.
I also added cloud media storage and ISR workflows to balance SEO, speed, and freshness.`,
    },
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "NextAuth",
      "Vercel Blob",
    ],
    architecture: {
      pt: [
        "Arquitetura fullstack com App Router",
        "Autenticação baseada em JWT",
        "RBAC via middleware",
        "Modelagem relacional de domínio com Prisma",
        "Integração com armazenamento de arquivos em nuvem",
      ],
      en: [
        "App Router fullstack architecture",
        "JWT-based authentication",
        "RBAC via middleware",
        "Relational domain modeling with Prisma",
        "Cloud file storage integration",
      ],
    },
    technicalDecisions: {
      pt: [
        "Escolhi RBAC no middleware em vez de checagens somente na UI para garantir enforcement antes da renderização.",
        "Escolhi modelagem relacional com Prisma em vez de estrutura frouxa de dados para preservar consistência de domínio e ownership.",
        "Escolhi ISR em páginas públicas em vez de renderização dinâmica integral para equilibrar SEO, velocidade e atualização.",
      ],
      en: [
        "I chose middleware RBAC instead of UI-only checks to enforce authorization before rendering.",
        "I chose relational Prisma modeling instead of a loose data structure to preserve domain consistency and ownership.",
        "I chose ISR on public pages instead of fully dynamic rendering to balance SEO, speed, and freshness.",
      ],
    },
    highlights: {
      pt: [
        "CRUD com validação de ownership",
        "Validação condicional na API de leads",
        "Log de atividade para trilha de auditoria",
        "Metadata dinâmica por imóvel",
        "ISR para otimização de performance",
      ],
      en: [
        "CRUD with ownership validation",
        "Conditional validation in lead API",
        "Activity logging for audit trail",
        "Dynamic metadata per property",
        "ISR for performance optimization",
      ],
    },
    impact: {
      pt: [
        "Operação imobiliária centralizada",
        "Fluxo de captação de leads estruturado",
        "SEO e discoverability de imóveis aprimorados",
      ],
      en: [
        "Centralized real estate operations",
        "Structured lead capture workflow",
        "Improved SEO and property discoverability",
      ],
    },
    gallery: [
      {
        src: "/cases/gordo-construcoes/overview.png",
        alt: {
          pt: "Visão geral da plataforma Gordo Construções",
          en: "Gordo Construções platform overview",
        },
        caption: {
          pt: "Catálogo imobiliário com navegação pública e busca orientada a conversão.",
          en: "Real estate catalog with public navigation and conversion-oriented search.",
        },
      },
      {
        src: "/cases/gordo-construcoes/flow.png",
        alt: {
          pt: "Fluxo de captação de leads na Gordo Construções",
          en: "Gordo Construções lead capture flow",
        },
        caption: {
          pt: "Fluxo de lead com validações condicionais e rastreabilidade.",
          en: "Lead flow with conditional validation and traceability.",
        },
      },
      {
        src: "/cases/gordo-construcoes/admin.png",
        alt: {
          pt: "Painel administrativo da Gordo Construções",
          en: "Gordo Construções admin dashboard",
        },
        caption: {
          pt: "Painel autenticado para CRUD com regras de ownership e auditoria.",
          en: "Authenticated dashboard for CRUD with ownership and audit rules.",
        },
      },
    ],
    metrics: [
      {
        label: { pt: "Lighthouse", en: "Lighthouse" },
        value: {
          pt: "Mobile: [preencher] | Desktop: [preencher]",
          en: "Mobile: [fill] | Desktop: [fill]",
        },
      },
      {
        label: { pt: "Tempo de publicação", en: "Publishing time" },
        value: {
          pt: "Antes: [preencher] -> Depois: [preencher]",
          en: "Before: [fill] -> After: [fill]",
        },
      },
      {
        label: { pt: "SEO / Google Search Console", en: "SEO / Google Search Console" },
        value: {
          pt: "Impressões: [preencher] | Cliques: [preencher] | CTR: [preencher]",
          en: "Impressions: [fill] | Clicks: [fill] | CTR: [fill]",
        },
      },
    ],
    results: {
      pt: [
        "Antes: catálogo público e gestão interna não tinham sincronização confiável -> Depois: a operação ficou centralizada em uma única plataforma.",
        "Antes: leads entravam sem validação consistente -> Depois: o fluxo ganhou validações e trilha de atividade.",
        "Antes: imóveis estratégicos tinham pouca visibilidade orgânica -> Depois: metadata dinâmica ajudou a melhorar discoverability.",
      ],
      en: [
        "Before: the public catalog and internal management were weakly synchronized -> After: operations became centralized in one platform.",
        "Before: leads arrived without consistent validation -> After: the flow gained proper validation and activity traceability.",
        "Before: key properties had low organic visibility -> After: dynamic metadata helped improve discoverability.",
      ],
    },
    links: [
      {
        label: "Live",
        href: "https://gordo-construcoes.vercel.app/",
      },
      {
        label: "Repo",
        href: "https://github.com/carlossb",
      },
    ],
    seoTitle: "Gordo Construções | Antonio Gomes",
  },
  {
    slug: "tia-emilia",
    title: {
      pt: "Tia Emília – E-commerce de Produtos Digitais com IA e PIX",
      en: "Tia Emília – Digital products e-commerce with AI and PIX",
    },
    cardImage: {
      src: "/cases/tia-emilia/home.png",
      alt: {
        pt: "Visão geral do e-commerce Tia Emília",
        en: "Tia Emília e-commerce overview",
      },
    },
    shortDescription: {
      pt: "E-commerce fullstack de produtos digitais com PIX, webhook assíncrono e entrega automatizada.",
      en: "Fullstack digital products storefront with PIX, asynchronous webhooks, and automated delivery.",
    },
    description: {
      pt: `Plataforma fullstack para venda de produtos digitais educativos, com checkout via PIX, processamento assíncrono de webhook e entrega automatizada por e-mail.
O projeto também inclui gestão de conteúdo com apoio de IA para manter o ritmo editorial sem depender de operação manual.`,
      en: `Fullstack platform for selling educational digital products, with PIX checkout, asynchronous webhook processing, and automated email delivery.
It also includes AI-assisted content workflows to keep the editorial side moving without manual-heavy operations.`,
    },
    challenge: {
      pt: `A venda dependia de confirmação manual de pagamento e envio repetitivo.
Isso gerava atraso na entrega, risco de inconsistência e pouca rastreabilidade no ciclo de compra.`,
      en: `Sales depended on manual payment confirmation and repetitive fulfillment steps.
That created delivery delays, inconsistency risk, and limited traceability across the purchase flow.`,
    },
    solution: {
      pt: `Implementei checkout PIX com Mercado Pago, processamento assíncrono de webhook e reconciliação idempotente.
Automatizei a entrega por e-mail e conectei a gestão de conteúdo com apoio de IA para manter ritmo editorial.
Com isso, o fluxo transacional ficou mais confiável e exigiu menos intervenção manual.`,
      en: `I implemented PIX checkout with Mercado Pago, asynchronous webhook processing, and idempotent reconciliation.
I automated email delivery and connected content workflows with AI assistance to keep editorial cadence.
That made the transactional flow more reliable and reduced manual intervention.`,
    },
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "PostgreSQL (Neon)",
      "Drizzle ORM",
      "Mercado Pago",
      "Resend",
      "Vercel Blob",
      "OpenAI API",
    ],
    architecture: {
      pt: [
        "Arquitetura fullstack com App Router",
        "Server Actions + API Routes",
        "Processamento assíncrono de webhook",
        "Modelo de domínio unificado de agendamento",
        "Integração com gateway de pagamento externo",
      ],
      en: [
        "App Router fullstack architecture",
        "Server Actions + API Routes",
        "Asynchronous webhook processing",
        "Unified booking domain model",
        "External payment gateway integration",
      ],
    },
    technicalDecisions: {
      pt: [
        "Escolhi webhook idempotente em vez de processamento cego de eventos para evitar duplicidade financeira.",
        "Escolhi processamento assíncrono em vez de bloqueio no fluxo de checkout para desacoplar confirmação de pagamento da UX.",
        "Escolhi entrega transacional por e-mail em vez de envio manual para garantir rastreabilidade e consistência.",
      ],
      en: [
        "I chose idempotent webhook handling instead of blind event processing to prevent duplicate payment effects.",
        "I chose asynchronous processing instead of blocking checkout-time confirmation to decouple payment state from UX.",
        "I chose transactional email delivery instead of manual fulfillment to guarantee traceability and consistency.",
      ],
    },
    highlights: {
      pt: [
        "Geração dinâmica de QR Code PIX",
        "Reconciliação idempotente de webhook",
        "Resolução de conflito por sobreposição de agenda",
        "Fluxo editorial assistido por IA",
        "Entrega de e-mail transacional",
      ],
      en: [
        "PIX QR code dynamic generation",
        "Idempotent webhook reconciliation",
        "Booking overlap conflict resolution",
        "AI-assisted editorial workflow",
        "Transactional email delivery",
      ],
    },
    impact: {
      pt: [
        "Entrega automatizada de produtos digitais",
        "Redução da verificação manual de pagamento",
        "Gestão unificada de agenda e eventos",
      ],
      en: [
        "Automated digital product delivery",
        "Reduced manual payment verification",
        "Unified booking and event management",
      ],
    },
    gallery: [
      {
        src: "/cases/tia-emilia/overview.png",
        alt: {
          pt: "Visão geral do e-commerce Tia Emília",
          en: "Tia Emília e-commerce overview",
        },
        caption: {
          pt: "Página de produtos digitais com foco em aquisição e checkout.",
          en: "Digital products page focused on acquisition and checkout.",
        },
      },
      {
        src: "/cases/tia-emilia/flow.png",
        alt: {
          pt: "Fluxo PIX e webhook da Tia Emília",
          en: "Tia Emília PIX and webhook flow",
        },
        caption: {
          pt: "Checkout PIX com reconciliação idempotente e processamento assíncrono.",
          en: "PIX checkout with idempotent reconciliation and asynchronous processing.",
        },
      },
      {
        src: "/cases/tia-emilia/admin.png",
        alt: {
          pt: "Painel de gestão da Tia Emília",
          en: "Tia Emília management dashboard",
        },
        caption: {
          pt: "Gestão de pedidos e entregas com rastreabilidade de eventos.",
          en: "Order and fulfillment management with event traceability.",
        },
      },
    ],
    metrics: [
      {
        label: { pt: "Lighthouse", en: "Lighthouse" },
        value: {
          pt: "Mobile: [preencher] | Desktop: [preencher]",
          en: "Mobile: [fill] | Desktop: [fill]",
        },
      },
      {
        label: { pt: "Tempo de publicação", en: "Publishing time" },
        value: {
          pt: "Antes: [preencher] -> Depois: [preencher]",
          en: "Before: [fill] -> After: [fill]",
        },
      },
      {
        label: { pt: "SEO / Google Search Console", en: "SEO / Google Search Console" },
        value: {
          pt: "Impressões: [preencher] | Cliques: [preencher] | CTR: [preencher]",
          en: "Impressions: [fill] | Clicks: [fill] | CTR: [fill]",
        },
      },
    ],
    results: {
      pt: [
        "Antes: pagamento e entrega eram tratados manualmente -> Depois: o fluxo passou a ser automatizado com webhook e envio transacional.",
        "Antes: havia mais risco de duplicidade em eventos financeiros -> Depois: a reconciliação idempotente trouxe mais segurança operacional.",
        "Antes: a rastreabilidade era limitada -> Depois: a trilha de eventos facilitou auditoria e suporte.",
      ],
      en: [
        "Before: payment confirmation and fulfillment were manual -> After: the flow became automated with webhooks and transactional delivery.",
        "Before: financial events carried more duplication risk -> After: idempotent reconciliation added operational safety.",
        "Before: traceability was limited -> After: the event trail improved audit and support workflows.",
      ],
    },
    links: [
      {
        label: "Live",
        href: "https://tia-emilia-next.vercel.app/",
      },
      {
        label: "Repo",
        href: "https://github.com/carlossb",
      },
    ],
    seoTitle: "Tia Emília | Antonio Gomes",
  },
];
