/**
 * ──────────────────────────────────────────────────────────────────────────
 *  CONTEÚDO DO PORTFÓLIO  —  edite este arquivo para atualizar os textos.
 *  Os dados de commits ficam em content/commits.json
 *  (gerado por scripts/gerar-commits.py).
 *  Nos projetos da inChurch, números e nomes das telas são fictícios.
 * ──────────────────────────────────────────────────────────────────────────
 */

export const profile = {
  firstName: "Gabriel",
  lastName: "Vianna",
  name: "Gabriel Vianna",
  title: "Dados & Automação",
  description:
    "Analista de dados e automação no Rio de Janeiro. Fluxos em n8n, Python e RPA que eliminam o trabalho repetitivo, e dashboards em Power BI que viram decisão.",
  // Frases do efeito de digitação do hero.
  roles: [
    "Analista de Dados & BI",
    "Automação com n8n",
    "Python · Pandas · FastAPI",
    "RPA com Playwright",
    "Power BI · SQL · BigQuery",
  ],
  lead: { before: "Transformo processos manuais em ", em: "pipelines que rodam sozinhos." },
  sub: "Dados e automação de ponta a ponta: fluxos em n8n, Python e RPA que eliminam o trabalho repetitivo, e dashboards em Power BI que viram decisão.",
  meta: [
    { label: "Hoje:", value: "inChurch · BI & Automação" },
    { label: "Base:", value: "Rio de Janeiro" },
  ],
  introTagline: "dados · automação · BI",
  location: "Rio de Janeiro, Brasil",
  photo: "/perfil.jpg",
  photoCaption: "Rio de Janeiro · BR",
  email: "gabrielmlvianna@gmail.com",
  linkedin: "https://www.linkedin.com/in/viannadev/",
  github: "https://github.com/viannaanalyst",
  whatsapp: "https://wa.me/5522999324704",
  // Caminho do PDF do currículo (ex.: "/curriculo.pdf" em public/). Vazio = botões escondidos.
  resume: "/Curriculo-Gabriel-Vianna.pdf",
} as const;

export const navLinks = [
  { href: "#sobre", label: "Sobre" },
  { href: "#entrego", label: "Como eu entrego" },
  { href: "#projetos", label: "Projetos" },
  { href: "#contato", label: "Contato" },
];

export const footerLinks = [
  { href: "#sobre", label: "Sobre" },
  { href: "#entrego", label: "Como eu entrego" },
  { href: "#projetos", label: "Projetos" },
  { href: "#experiencia", label: "Experiência" },
  { href: "#contribuicoes", label: "Contribuições" },
];

export const about = {
  kicker: "Sobre",
  title: { before: "Eu tiro o trabalho ", muted: "manual", after: " do caminho." },
  paragraphs: [
    "Trabalho na fronteira entre dados e automação: encontro o processo que consome horas do time e transformo num fluxo que roda sozinho, com validação, log e zero retrabalho.",
    "A base é Business Intelligence (Power BI, DAX, SQL, BigQuery). O que mais gosto é orquestrar: n8n integrando APIs, Python fazendo o que ninguém quer fazer na mão, e RPA resolvendo o que não tem API.",
  ],
};

/* ───────────── Hero: card do pipeline ───────────── */

export const pipeline = {
  title: "Pipeline de vendas",
  chip: "produção",
  idle: "agendado 07:00",
  nodes: [
    { x: 95, y: 62, icon: "hook", title: "Webhook", idle: "aguardando", done: "pedido recebido" },
    { x: 280, y: 62, icon: "py", title: "Python", idle: "pandas", done: "12.480 linhas" },
    { x: 465, y: 62, icon: "chk", title: "Validação", idle: "regras", done: "37 corrigidos" },
    { x: 465, y: 188, icon: "db", title: "BigQuery", idle: "carga", done: "gravado · 0,8s" },
    { x: 280, y: 188, icon: "bi", title: "Power BI", idle: "refresh", done: "atualizado" },
    { x: 95, y: 188, icon: "msg", title: "WhatsApp", idle: "aviso", done: "time avisado" },
  ],
  records: 12480,
  runsToday: 143,
  spark: [40, 55, 35, 60, 48, 70, 52, 66, 44, 58, 72, 50, 62, 80, 57, 68, 75, 61, 83, 70, 77, 90, 72, 64],
};

/* ───────────── Como eu entrego (bento) ───────────── */

export const delivery = {
  kicker: "Como eu entrego",
  title: { before: "Do processo manual ", muted: "ao fluxo no ar." },
  text: "Dados e automação de ponta a ponta: código, integrações, painéis, robôs e IA trabalhando juntos.",
  cards: {
    editor: {
      title: "Automação com Python e SQL",
      text: "ETL, validação e cargas agendadas, com código versionado e log de cada execução.",
    },
    services: {
      title: "Integrações e APIs",
      text: "Sistemas conversando por API REST, webhooks e filas, orquestrados no n8n.",
    },
    dashboard: {
      title: "Dashboards e BI",
      text: "Indicadores no Power BI e no Streamlit que viram decisão, não só gráfico.",
    },
    rpa: {
      title: "RPA e robôs",
      text: "Robôs em Playwright para sistemas sem API: certificado digital, 2FA e upload.",
    },
    ia: {
      title: "IA e documentos",
      text: "OCR e LLMs lendo PDFs e devolvendo dados estruturados, prontos para o banco.",
    },
  },
};

/**
 * Arquivos do editor. Marcação: [k]palavra-chave[/] [s]string[/] [f]função[/]
 * [n]decorator[/] e linhas que começam com [c] são comentário.
 */
export const editorFiles = [
  {
    name: "etl_vendas.py",
    tag: "PY",
    code: [
      "[c]# roda todo dia às 07:00 pelo n8n",
      "[k]import[/] pandas [k]as[/] pd",
      "[k]from[/] google.cloud [k]import[/] bigquery",
      "",
      "[k]def[/] [f]carregar_vendas[/](desde: str) -> pd.DataFrame:",
      "    df = crm.[f]pedidos[/](desde=desde)",
      '    df[[s]"valor"[/]] = df[[s]"valor"[/]].[f]astype[/](float)',
      '    df = df.[f]drop_duplicates[/]([s]"pedido_id"[/])',
      "    [k]return[/] [f]validar[/](df, regras=REGRAS)",
      "",
      'vendas = [f]carregar_vendas[/]([s]"2026-12-01"[/])',
      'bq.[f]load_table_from_dataframe[/](vendas, [s]"vendas.diario"[/])',
      '[f]avisar_time[/]([s]f"{len(vendas)} pedidos carregados"[/])',
    ],
  },
  {
    name: "metas.sql",
    tag: "SQL",
    code: [
      "[c]-- meta x realizado por vendedor no mês",
      "[k]SELECT[/] v.nome,",
      "       [f]SUM[/](p.valor)            [k]AS[/] realizado,",
      "       m.meta,",
      "       [f]ROUND[/]([f]SUM[/](p.valor) / m.meta, 2) [k]AS[/] atingimento",
      "[k]FROM[/] vendas.pedidos p",
      "[k]JOIN[/] rh.vendedores v [k]USING[/] (vendedor_id)",
      "[k]JOIN[/] metas.mensal m [k]USING[/] (vendedor_id)",
      "[k]WHERE[/] p.data >= [f]DATE_TRUNC[/]([f]CURRENT_DATE[/](), [k]MONTH[/])",
      "[k]GROUP BY[/] v.nome, m.meta",
      "[k]ORDER BY[/] atingimento [k]DESC[/];",
    ],
  },
  {
    name: "webhook.py",
    tag: "PY",
    code: [
      "[k]from[/] fastapi [k]import[/] FastAPI, Request",
      "",
      "app = [f]FastAPI[/]()",
      "",
      '[n]@app.post[/]([s]"/webhook/pedido"[/])',
      "[k]async def[/] [f]novo_pedido[/](req: Request):",
      "    dados = [k]await[/] req.[f]json[/]()",
      '    [k]if not[/] [f]assinatura_valida[/](req): [k]return[/] {[s]"ok"[/]: [k]False[/]}',
      '    fila.[f]enviar[/]([s]"pedidos"[/], dados)',
      '    [k]return[/] {[s]"ok"[/]: [k]True[/]}',
    ],
  },
];

/** Esteira de integrações: [ícone, nome, descrição, latência em ms]. */
export const integrations: Array<[string, string, string, number]> = [
  ["n8n", "n8n", "Orquestra fluxos e webhooks", 14],
  ["supabase", "Supabase", "Postgres, Auth e Storage", 9],
  ["googlebigquery", "BigQuery", "Data warehouse e views", 38],
  ["hubspot", "HubSpot", "CRM: contatos, negócios e MQL", 112],
  ["superlogica", "Superlógica", "ERP financeiro via API", 88],
  ["whatsapp", "Evolution API", "WhatsApp com respostas automáticas", 61],
  ["meta", "Meta Ads API", "Campanhas e métricas", 96],
  ["google", "Google Workspace", "Gmail, Agenda e Drive", 71],
  ["claude", "Claude · MCP", "Agentes de IA com ferramentas", 230],
  ["openai", "OpenAI", "Leitura de documentos com LLM", 180],
  ["tribunal", "PJe e tribunais", "Peticionamento por robô", 640],
  ["resend", "Resend", "E-mails transacionais", 52],
  ["sentry", "Sentry", "Erros e alertas em produção", 44],
  ["vercel", "Vercel", "Deploy a cada push", 33],
  ["cloudflare", "Cloudflare", "DNS, CDN e Workers", 21],
];

export const dashboardDemo = {
  title: "Painel comercial",
  period: "dez · 2026",
  months: ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"],
  values: [42, 50, 46, 58, 55, 63, 60, 70, 66, 78, 74, 96],
  revenue: 1.28,
  goal: 87,
};

export const rpaDemo = {
  title: "Robô de peticionamento",
  url: "tribunal.jus.br/peticionamento",
  steps: [
    { label: "Abrir o portal do tribunal", time: "2,1s", ms: 900 },
    { label: "Login com certificado A1", time: "3,4s", ms: 1100 },
    { label: "Código 2FA automático", time: "0,9s", ms: 600 },
    { label: "Anexar petição e 4 docs", time: "6,2s", ms: 1300 },
    { label: "Protocolo gerado", time: "0,8s", ms: 600 },
  ],
};

/** Campos extraídos: [chave, valor JSON, linha do documento destacada (-1 = nenhuma)]. */
export const iaDemo: Array<[string, string, number]> = [
  ["tipo", '"nota_fiscal"', 1],
  ["cnpj", '"12.345.678/0001-90"', 2],
  ["valor", "4820.50", 5],
  ["vencimento", '"2026-12-20"', 6],
  ["centro_custo", '"marketing"', 8],
  ["confianca", "0.98", -1],
];

/* ───────────── Com o que eu trabalho (cartas) ───────────── */

export const stackSection = {
  kicker: "Stack",
  title: { before: "Com o que ", muted: "eu trabalho." },
  text: "As ferramentas por trás dos pipelines, painéis e robôs que eu coloco no ar. Passe o mouse nas cartas.",
};

/** [ícone, nome, descrição, cor da marca no hover] */
export const stack: Array<[string, string, string, string]> = [
  ["n8n", "n8n", "Fluxos que integram APIs, webhooks e orquestram processos.", "#EA4B71"],
  ["python", "Python", "Automação, ETL e APIs: o que ninguém quer fazer na mão.", "#3776AB"],
  ["claude", "Claude", "Agentes e MCP para extrair dados e automatizar análises.", "#D97757"],
  ["powerbi", "Power BI", "Dashboards com DAX avançado e modelagem para a decisão.", "#F2C811"],
  ["googlebigquery", "BigQuery", "Data warehouse com tabelas, views e agregações.", "#669DF6"],
  ["playwright", "Playwright", "RPA em sites sem API: certificado, 2FA e upload.", "#2EAD33"],
  ["supabase", "Supabase", "PostgreSQL, Auth e Storage para apps e robôs.", "#3FCF8E"],
  ["fastapi", "FastAPI", "Microsserviços e webhooks rápidos e tipados.", "#009688"],
  ["hubspot", "HubSpot", "CRM integrado ao BI: contatos, negócios e MQL.", "#FF7A59"],
  ["nextdotjs", "Next.js", "Painéis e sistemas internos com React no ar.", "#ffffff"],
  ["pandas", "Pandas", "Tratamento, limpeza e validação de dados em escala.", "#E70488"],
  ["sqlserver", "SQL Server", "Consultas, views e procedures que alimentam o BI.", "#CC2927"],
  ["postgresql", "PostgreSQL", "Banco relacional com modelagem limpa e índices certos.", "#4169E1"],
  ["openai", "OpenAI", "LLMs para ler, classificar e responder documentos.", "#ffffff"],
  ["googlegemini", "Gemini", "Modelos multimodais para OCR e documentos.", "#8E75B2"],
  ["streamlit", "Streamlit", "Apps analíticos internos em poucas horas.", "#FF4B4B"],
  ["vercel", "Vercel", "Deploy contínuo dos painéis a cada push.", "#ffffff"],
  ["docker", "Docker", "Robôs e serviços isolados, iguais do dev à produção.", "#2496ED"],
  ["git", "Git", "Versionamento e revisão de tudo que vai para produção.", "#F05032"],
];

/* ───────────── Projetos ───────────── */

export const projectsSection = {
  kicker: "Projetos",
  title: { before: "Meus ", muted: "projetos." },
  text: "Produtos meus e sistemas que construí no trabalho. Nos da inChurch, os números e nomes das telas são fictícios.",
};

export type Project = {
  slug: string;
  category: string;
  title: string;
  titleMuted: string;
  /** Telas em public/projetos/<nome>.webp (as com "-m-" são de celular). */
  shots: string[];
  description: string;
  tags: string[];
  site?: { label: string; href: string };
  note?: string;
};

export const projects: Project[] = [
  {
    slug: "peticionaaqui",
    category: "Produto · SaaS jurídico",
    title: "PeticionaAqui",
    titleMuted: "",
    shots: ["pa-home", "pa-calc", "pa-lote", "pa-mon", "pa-pet", "pa-mod", "pa-m-home", "pa-m-calc"],
    description:
      "Plataforma que protocola petições nos tribunais por robô. Mapeei PJe, eproc, Projudi e e-SAJ, com login por certificado digital, 2FA automático, fila de envios e painel para o escritório acompanhar cada protocolo.",
    tags: ["Next.js", "Supabase", "Playwright", "Python", "Resend", "Sentry"],
    site: { label: "Ver site", href: "https://peticionaaqui.com.br" },
  },
  {
    slug: "fechamentos",
    category: "BI & automação · inChurch",
    title: "Fechamentos",
    titleMuted: " & comissões",
    shots: ["fechamentos-1", "fechamentos-2", "fechamentos-3", "fechamentos-4"],
    description:
      "App que fecha as vendas e o upsell do mês, calcula comissões e metas por canal (com férias proporcionais), confere preços contra a tabela e avisa divergências no grupo. Substituiu planilhas e fluxos soltos.",
    tags: ["Next.js", "Supabase", "BigQuery", "n8n", "Vercel"],
    note: "Sistema interno · telas com dados fictícios",
  },
  {
    slug: "marketing",
    category: "Dados de marketing · inChurch",
    title: "Marketing",
    titleMuted: " dash",
    shots: ["marketing-1", "marketing-2", "marketing-3", "marketing-4"],
    description:
      "Painel de marketing que cruza HubSpot, Meta Ads e BigQuery: MQL por origem, conversão de lead em venda, custo por canal e investimento por mês, com carga diária automática.",
    tags: ["BigQuery", "HubSpot", "Meta Ads API", "Next.js", "SQL"],
    note: "Sistema interno · telas com dados fictícios",
  },
  {
    slug: "portal-colaborador",
    category: "RH & DP · inChurch",
    title: "Portal do",
    titleMuted: " colaborador",
    shots: ["dp-1", "dp-2", "dp-3", "dp-4"],
    description:
      "Sistema do DP com folha de pagamento, notas de PJ, férias, auxílio creche, vale-transporte, plano e odonto. O colaborador pede pelo portal e o DP aprova num lugar só, integrado à API do ERP financeiro.",
    tags: ["Next.js", "Supabase", "Superlógica API", "Vercel"],
    note: "Sistema interno · telas com dados fictícios",
  },
  {
    slug: "newlex",
    category: "Produto · software jurídico com IA",
    title: "NewLex",
    titleMuted: "",
    shots: ["nl-home", "nl-s1", "nl-s2", "nl-m-home", "nl-s3", "nl-s4", "nl-s5", "nl-s6"],
    description:
      "Software jurídico que centraliza processos, prazos, clientes, financeiro e peticionamento. Por trás: robô em Playwright que protocola no PJe, eproc e e-SAJ com certificado e 2FA, worker em FastAPI com OCR, anonimização e assinatura ICP-Brasil, e a IA do escritório dentro do Claude e do ChatGPT via MCP.",
    tags: ["Python", "FastAPI", "Playwright", "OCR", "MCP", "Supabase"],
    site: { label: "Ver site", href: "https://newlex.com.br" },
  },
  {
    slug: "quill",
    category: "App desktop",
    title: "Quill",
    titleMuted: "",
    shots: ["quill-1", "quill-2", "quill-3", "quill-4"],
    description:
      "App de e-mail e agenda para Mac, feito em Tauri e React: Gmail, Google Agenda e iCloud numa caixa só, rápida e com atalhos de teclado, com atualização automática assinada.",
    tags: ["Tauri", "React", "TypeScript", "Gmail API", "Google Calendar"],
    note: "App pessoal · em uso diário",
  },
];

/* ───────────── Contribuições ───────────── */

export const contributionsSection = {
  kicker: "Contribuições",
  title: { before: "Código ", muted: "todo dia." },
  text: "Commits reais nos meus repositórios, pessoais e de trabalho, nos últimos 12 meses.",
  filters: [
    { id: "all", label: "Tudo" },
    { id: "w", label: "Trabalho · inChurch" },
    { id: "p", label: "Projetos pessoais" },
  ] as const,
};

/* ───────────── Experiência ───────────── */

export const experienceSection = {
  kicker: "Experiência",
  title: { before: "Onde eu ", muted: "já entreguei." },
  text: "Do setor público à tecnologia: dados confiáveis, processo enxuto e decisão mais rápida.",
};

export type Job = {
  org: string;
  role: string;
  from: string;
  to: string;
  year: string;
  description: string;
  activities: string[];
  tags: string[];
  /** Projetos ligados (slug de `projects`). */
  related?: Array<{ label: string; slug: string }>;
};

export const experience: Job[] = [
  {
    org: "inChurch",
    role: "Analista de BI e Automação",
    from: "03/2026",
    to: "hoje",
    year: "2026",
    description:
      "Workflows em n8n que integram APIs e orquestram processos críticos, pipelines no BigQuery e sistemas internos que tiraram o time das planilhas.",
    activities: [
      "Workflows em n8n integrando APIs e processos críticos",
      "Pipelines no BigQuery com SQL: tabelas, views e agregações",
      "Python (Pandas) validando dados antes do BI",
      "Dashboards em Power BI e apps em Streamlit e Next.js",
    ],
    tags: ["n8n", "BigQuery", "SQL", "Python", "Power BI", "Next.js", "Supabase"],
    related: [
      { label: "Fechamentos & comissões", slug: "fechamentos" },
      { label: "Marketing dash", slug: "marketing" },
      { label: "Portal do colaborador", slug: "portal-colaborador" },
    ],
  },
  {
    org: "Controladoria Geral do Estado",
    role: "Analista de Dados",
    from: "03/2024",
    to: "02/2026",
    year: "2024",
    description:
      "Extração e transformação em PostgreSQL alimentando o Qlik Sense, com foco em qualidade e integridade dos dados para os relatórios analíticos.",
    activities: [
      "Extração e transformação em PostgreSQL para o Qlik Sense",
      "Qualidade e integridade das bases",
      "Suporte aos usuários e administração do Discourse",
    ],
    tags: ["PostgreSQL", "SQL", "Qlik Sense", "ETL", "Discourse"],
  },
  {
    org: "Finep",
    role: "Inovação e Pesquisa · Dados",
    from: "10/2023",
    to: "03/2024",
    year: "2023",
    description:
      "Análise e tratamento de dados: extração, limpeza e organização das informações, dashboards em Power BI e automações em Python.",
    activities: [
      "Dashboards no Power BI para acompanhamento",
      "Automações em Python para grandes volumes de dados",
      "Relatórios e controle das bases",
    ],
    tags: ["Power BI", "Python", "Pandas", "ETL"],
  },
];

export const education = [{ course: "Bacharel em Gestão da Tecnologia da Informação", date: "12/2025" }];

export const certificates = [
  "Formação completa Power BI + SQL Server",
  "Xperiun · SQL Server, modelagem e DAX avançado",
  "Fundamentos do Databricks",
];

/* ───────────── Contato e rodapé ───────────── */

export const contact = {
  kicker: "Contato",
  title: { before: "Tem um processo manual ", muted: "sobrando?" },
  text: "Me conta qual é. Se dá para automatizar, integrar ou virar painel, eu te mostro como.",
};

export const footer = {
  tagline: ["Rio de Janeiro, Brasil", "Dados, automação e BI"],
  copyright: "© 2026 Gabriel Vianna",
  madeWith: "Feito com Next.js · no ar na Vercel",
};
