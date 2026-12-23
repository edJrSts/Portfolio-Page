export type ProjectCategory = 'Todos' | 'Full Stack' | 'Automação & IA' | 'Arquitetura' | 'QA';

export interface ProjectItem {
  id: string;
  title: string;
  shortDescription: string;
  status: string;
  featured?: boolean;
  categories: Exclude<ProjectCategory, 'Todos'>[];
  stack: string[];
  overview: string;
  problem: string;
  architecture: string[];
  decisions: string[];
}

const BRAND_NAME = 'edJrSts';

export const PROFILE = {
  name: 'Edvaldo dos Santos',
  brandName: BRAND_NAME,
  brand: `<${BRAND_NAME} />`,
  role: 'Desenvolvedor Full Stack | Engenharia de Computação (UFS)',
  location: 'Aracaju / SE, Brasil',
  availability: 'Aberto a oportunidades em Full Stack',
  email: 'edvaldodossantos737@gmail.com',
  phone: '(79) 99638-7985',
  whatsappUrl: 'https://wa.me/5579996387985',
  githubUrl: `https://github.com/${BRAND_NAME}`,
  githubHandle: `@${BRAND_NAME}`,
  linkedinUrl: 'https://linkedin.com/in/edvaldo-dos-santos-7062a5217',
  cvUrl: '/Edvaldo_CV.pdf',
};

export const HIGHLIGHTS = [
  { label: 'Foco', value: 'Full Stack, Arquitetura & Automação' },
  { label: 'Base', value: 'Aracaju / SE — Eng. de Computação (UFS)' },
  { label: 'Atuação atual', value: 'SEBRAE-SE & SofTeam' },
  { label: 'Diferencial', value: 'Ciclo completo (Docs, Código e Qualidade)' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'transfereobras',
    title: 'Sistema Transfere Obras',
    shortDescription:
      'Sistema web para gestão de obras públicas municipais, centralizando a coleta e validação de dados e o monitoramento do andamento das obras.',
    status: 'Concluído (POC I e II · UFS)',
    featured: true,
    categories: ['Full Stack', 'Arquitetura'],
    stack: [
      '.NET 10',
      'C#',
      'FastEndpoints',
      'Entity Framework Core',
      'PostgreSQL',
      'React 19',
      'TypeScript',
      'Vite',
      'Docker Compose',
    ],
    overview:
      'Construção de ponta a ponta nas disciplinas de Prática Orientada em Computação I e II (UFS, 2026) de um sistema web para gestão de obras públicas municipais, focado no fluxo colaborativo de coleta e validação de dados para centralizar as informações e monitorar o andamento das obras.',
    problem:
      'Retrabalho, perda de prazos e falta de rastreabilidade na coleta e acompanhamento documental de obras junto às secretarias municipais.',
    architecture: [
      'Back-end em .NET 10 com arquitetura Vertical Slices e FastEndpoints (padrão REPR).',
      'Result Pattern para padronização das respostas da API e persistência em PostgreSQL via Entity Framework Core.',
      'Interface Single Page Application (SPA) em React 19, Vite e TypeScript.',
      'Orquestração da infraestrutura de implantação com Docker Compose.',
      'Documento de Modelo Arquitetural conforme a norma ISO/IEC/IEEE 42010:2011, com ADRs estruturais e de persistência.',
    ],
    decisions: [
      'Escolha do FastEndpoints (REPR) e Vertical Slices para organizar o back-end por funcionalidade.',
      'Padronização das respostas com Result Pattern e registro de decisões em ADRs para rastreabilidade arquitetural.',
    ],
  },
  {
    id: 'rpa-viagens',
    title: 'RPA de Prestações de Contas',
    shortDescription:
      'Automação robótica para coleta e verificação de prestações de contas de viagens pendentes, enviando alertas automatizados por e-mail aos solicitantes.',
    status: 'Em produção (SEBRAE-SE)',
    categories: ['Automação & IA'],
    stack: ['Python', 'Playwright', 'RPA', 'Automação de E-mail'],
    overview:
      'Automação RPA em produção no SEBRAE-SE para coleta e verificação de prestações de contas de viagens, identificando pendências, enviando alertas automáticos aos solicitantes e gerando um relatório diário para a equipe responsável.',
    problem:
      'Verificação manual recorrente e risco de atraso no envio de cobranças de prestação de contas.',
    architecture: [
      'Script em Python com Playwright para navegação, coleta e validação das pendências.',
      'Disparo automático de alertas por e-mail aos solicitantes.',
      'Envio de relatório diário à equipe responsável pela gestão das prestações de contas.',
    ],
    decisions: [
      'Escolha do Playwright pela estabilidade em interações com interfaces web modernas e facilidade de manutenção.',
    ],
  },
  {
    id: 'lista-telefonica',
    title: 'Lista Telefônica Corporativa',
    shortDescription:
      'Aplicação web corporativa com painel administrativo, integrada ao Active Directory via fluxos do n8n para sincronização automatizada do status (ativo/inativo) dos colaboradores.',
    status: 'Entregue (SEBRAE-SE)',
    categories: ['Full Stack', 'Automação & IA'],
    stack: ['React', 'C#/.NET', 'n8n', 'Active Directory', 'APIs REST'],
    overview:
      'Nova Lista Telefônica corporativa do SEBRAE-SE com gestão centralizada de contatos institucionais e painel administrativo para manutenção dos registros.',
    problem:
      'Desatualização frequente de ramais e colaboradores desligados no diretório interno.',
    architecture: [
      'Interface web com painel administrativo integrada a back-end em C#/.NET.',
      'Fluxo automatizado no n8n consultando o Active Directory para atualizar o status (ativo/inativo) dos usuários.',
    ],
    decisions: [
      'Desacoplamento da sincronização de identidades no n8n para simplificar a manutenção da integração corporativa.',
    ],
  },
  {
    id: 'sistema-chamados',
    title: 'Sistema Integrado de Chamados',
    shortDescription:
      'Sistema para geração automatizada de chamados via chat integrado a agente de IA, com orquestração de fluxos por webhooks e n8n.',
    status: 'Desenvolvido (SEBRAE-SE)',
    categories: ['Full Stack', 'Automação & IA', 'Arquitetura'],
    stack: ['React', 'C#', 'n8n', 'Agente de IA', 'Webhooks', 'APIs REST'],
    overview:
      'Sistema desenvolvido no SEBRAE-SE para automatizar a abertura de chamados a partir de conversas em chat, integrado a um agente de IA.',
    problem:
      'Reduzir o esforço manual de triagem e registro de solicitações internas.',
    architecture: [
      'Front-end em React conectado à API em C#.',
      'Orquestração dos fluxos de atendimento com n8n, APIs REST e webhooks integrando o agente de IA.',
    ],
    decisions: [
      'Uso de webhooks e n8n para desacoplar o processamento de IA do núcleo da aplicação.',
    ],
  },
  {
    id: 'softools',
    title: 'Softools',
    shortDescription:
      'Plataforma corporativa para gestão operacional de empresas e startups, com módulos integrados e arquitetura multi-tenant.',
    status: 'Em desenvolvimento (SofTeam · UFS)',
    categories: ['Full Stack', 'Arquitetura'],
    stack: ['C#/.NET', 'React', 'TypeScript', 'Multi-tenant', 'APIs REST'],
    overview:
      'Atuação Full Stack no desenvolvimento da Softools, plataforma corporativa para gestão operacional de empresas e startups na SofTeam (Empresa Júnior da UFS).',
    problem:
      'Organizar módulos integrados de gestão de projetos, equipes, membros e documentos em uma base compartilhada por múltiplas organizações.',
    architecture: [
      'Implementação Full Stack de módulos integrados para gestão de projetos, equipes, membros e documentos.',
      'Exploração de arquitetura multi-tenant com front-end em React/TypeScript e APIs em C#/.NET.',
    ],
    decisions: [
      'Uso de arquitetura multi-tenant para atender múltiplas organizações com uma base de código compartilhada.',
    ],
  },
  {
    id: 'afirmativo-qa',
    title: 'Sistema AFIRMAtivo — QA',
    shortDescription:
      'Atuação cruzada em Garantia de Qualidade (QA) na UFS (2026), estruturando Session-Based Testing, exploratory charters e padronização de issues.',
    status: 'QA Externo (POC II · UFS)',
    categories: ['QA'],
    stack: ['Session-Based Testing', 'Testes Exploratórios', 'GitHub Issues', 'QA'],
    overview:
      'Atuação cruzada em Garantia de Qualidade (QA) na disciplina de Prática Orientada em Computação II (UFS, 2026), validando e testando um software desenvolvido por equipe terceira para garantir a qualidade técnica e a estabilidade das entregas.',
    problem:
      'Validar regras de negócio complexas e garantir clareza na reprodução de falhas antes da entrega.',
    architecture: [
      'Estruturação de Session-Based Testing e execução de exploratory charters.',
      'Criação de templates padronizados para abertura de issues e relatórios de defeitos no GitHub.',
    ],
    decisions: [
      'Separação entre investigação exploratória e registro estruturado de evidências para acelerar o triaging da equipe desenvolvedora.',
    ],
  },
];

export const STACK_GROUPS = [
  {
    title: 'Front-end',
    items: ['HTML', 'CSS', 'TypeScript', 'React', 'Next.js', 'Vite'],
  },
  {
    title: 'Back-end',
    items: ['C', 'C#/.NET', 'Python', 'Java', 'Spring Boot', 'APIs REST'],
  },
  {
    title: 'Frameworks & ORM',
    items: ['.NET 10', 'Entity Framework Core', 'FastEndpoints'],
  },
  {
    title: 'Banco de Dados',
    items: ['PostgreSQL', 'MySQL', 'SQL Server'],
  },
  {
    title: 'DevOps & Infraestrutura',
    items: ['Docker', 'RabbitMQ', 'Git', 'GitHub', 'GitLab', 'Linux'],
  },
  {
    title: 'Automação & Integração',
    items: ['Python (Playwright)', 'n8n', 'RPA', 'Webhooks'],
  },
  {
    title: 'Arquitetura',
    items: ['Microsserviços', 'Multi-tenant', 'Vertical Slices'],
  },
  {
    title: 'Qualidade (QA)',
    items: ['Session-Based Testing', 'Testes Exploratórios', 'GitHub Issues'],
  },
  {
    title: 'Idiomas',
    items: ['Português (Nativo)', 'Inglês (Básico)'],
  },
];

export const TIMELINE = [
  {
    org: 'SEBRAE-SE',
    role: 'Estagiário em Desenvolvimento',
    period: '05/2025 – Atual',
    description:
      'Desenvolvimento da Lista Telefônica corporativa, automação RPA em Python/Playwright com relatório diário, sistema de chamados com agente de IA via n8n e manutenção de aplicações existentes.',
  },
  {
    org: 'SofTeam (Empresa Júnior UFS)',
    role: 'Assessor de Projetos (Desenvolvedor Full Stack)',
    period: '01/2025 – Atual',
    description:
      'Desenvolvimento Full Stack da Softools (módulos de projetos, equipes, membros e documentos em arquitetura multi-tenant) e da Landing Page institucional da SofTeam.',
  },
  {
    org: 'Universidade Federal de Sergipe (UFS)',
    role: 'Graduação em Engenharia de Computação',
    period: '07/2022 – Em andamento',
    description:
      'Projetos acadêmicos em Prática Orientada em Computação I e II (2026): Sistema Transfere Obras (arquitetura e desenvolvimento Full Stack) e atuação cruzada em QA no Sistema AFIRMAtivo (POC II).',
  },
];
