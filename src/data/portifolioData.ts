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

export const PROFILE = {
  name: 'Edvaldo dos Santos',
  brand: '<edJrSts />',
  role: 'Estagiário em Desenvolvimento Full Stack | Engenharia de Computação (UFS)',
  location: 'Aracaju / Sergipe, Brasil',
  availability: 'Disponível para oportunidades como Desenvolvedor',
  githubUrl: 'https://github.com/edJrSts',
  githubHandle: '@edJrSts',
  linkedinUrl: 'https://linkedin.com/in/edvaldo-dos-santos-7062a5217',
  email: 'edvaldodossantos737@gmail.com', 
  cvUrl: '/Edvaldo_CV.pdf',
};

export const HIGHLIGHTS = [
  { label: 'Foco', value: 'Full Stack, Arquitetura & Automação' },
  { label: 'Base', value: 'Aracaju / SE — Eng. de Computação (UFS)' },
  { label: 'Atuação atual', value: 'SEBRAE-SE & SofTeam' },
  { label: 'Diferencial', value: 'Ciclo completo (Docs, Código e CI/CD)' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'transfereobras',
    title: 'TransfereObras',
    shortDescription:
      'Sistema web de gestão de obras públicas municipais focado na centralização de dados e monitoramento do andamento das obras.',
    status: 'Concluído (POC I e II — UFS)',
    featured: true,
    categories: ['Full Stack', 'Arquitetura'],
    stack: ['.NET 10', 'C#', 'FastEndpoints', 'PostgreSQL', 'React 19', 'TypeScript', 'Vite', 'Docker', 'GitHub Actions'],
    overview:
      'Aplicação desenvolvida de ponta a ponta na disciplina Prática Orientada à Computação I e II (UFS) para substituir controles manuais em planilhas na gestão de obras públicas municipais.',
    problem:
      'Retrabalho, perda de prazos e falta de rastreabilidade na coleta e acompanhamento documental de obras junto às secretarias municipais.',
    architecture: [
      'Back-end em .NET 10 organizado em Vertical Slices com FastEndpoints (padrão REPR).',
      'Padronização de respostas com Result Pattern e persistência em PostgreSQL via Entity Framework Core.',
      'Front-end SPA em React 19, Vite e TypeScript.',
      'Orquestração com Docker Compose e pipeline de CI/CD via GitHub Actions + GHCR em ambientes isolados.',
    ],
    decisions: [
      'Adoção do FastEndpoints em vez de MVC tradicional para maior coesão e performance.',
      'Relacionamentos direcionais no EF Core para evitar Shadow Properties e conflitos em migrações.',
      'Documentação arquitetural seguindo a norma ISO/IEC/IEEE 42010:2011 com ADRs.',
    ],
  },
  {
    id: 'rpa-viagens',
    title: 'RPA de Prestações de Contas',
    shortDescription:
      'Automação robótica para coleta e verificação de prestações de contas de viagens pendentes, enviando alertas automatizados por e-mail aos solicitantes.',
    status: 'Em produção (SEBRAE-SE)',
    categories: ['Automação & IA'],
    stack: ['Python', 'Playwright', 'Automação de E-mail'],
    overview:
      'Robô em produção no SEBRAE-SE responsável por monitorar periodicamente pendências de prestação de contas de viagens e notificar automaticamente os envolvidos.',
    problem:
      'Verificação manual recorrente e risco de atraso no envio de cobranças de prestação de contas.',
    architecture: [
      'Script em Python utilizando Playwright para navegação, coleta e validação das pendências.',
      'Processamento das regras de negócio e disparo automático de alertas por e-mail aos solicitantes.',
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
      'Diretório corporativo com gestão centralizada de contatos institucionais e sessão administrativa para manutenção de registros.',
    problem:
      'Desatualização frequente de ramais e colaboradores desligados no diretório interno.',
    architecture: [
      'Interface web em React integrada a back-end em C#/.NET.',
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
      'Sistema para geração automatizada de chamados via chat integrado a agente de IA, demonstrando arquitetura orientada a eventos com webhooks e orquestração de fluxos.',
    status: 'Protótipo entregue (não implantado em produção)',
    categories: ['Full Stack', 'Automação & IA', 'Arquitetura'],
    stack: ['React', 'C#', 'n8n', 'Agente de IA', 'Webhooks', 'APIs REST'],
    overview:
      'Solução de atendimento desenvolvida para automatizar a abertura de chamados a partir de conversas em chat.',
    problem:
      'Reduzir o esforço manual de triagem e registro de solicitações internas.',
    architecture: [
      'Front-end em React conectado à API em C#.',
      'Orquestração de eventos via webhooks e n8n integrando um agente de IA ao fluxo de abertura de chamados.',
    ],
    decisions: [
      'Uso de webhooks e n8n para desacoplar o processamento de IA do núcleo da aplicação.',
    ],
  },
  {
    id: 'softools',
    title: 'Softools',
    shortDescription:
      'Plataforma web desenvolvida na SofTeam com foco em arquitetura multi-tenant, microsserviços e CQRS.',
    status: 'SofTeam',
    categories: ['Full Stack', 'Arquitetura'],
    stack: ['C#/.NET', 'React', 'TypeScript', 'Multi-tenant', 'CQRS'],
    overview:
      'Atuação no desenvolvimento Full Stack da plataforma Softools dentro da empresa júnior SofTeam (UFS).',
    problem:
      'Necessidade de escalar e organizar funcionalidades em uma base compartilhada por múltiplos clientes/projetos.',
    architecture: [
      'Separação de responsabilidades aplicando CQRS em arquitetura multi-tenant e microsserviços.',
      'Front-end em React com TypeScript consumindo APIs REST em C#/.NET.',
    ],
    decisions: [
      'Uso de CQRS para desacoplar operações de leitura e escrita e manter a evolução do domínio mais previsível.',
    ],
  },
  {
    id: 'afirmativo-qa',
    title: 'Sistema AFIRMAtivo — QA',
    shortDescription:
      'Atuação cruzada como equipe de Garantia de Qualidade (QA) na disciplina POC II (UFS), estruturando testes exploratórios e padronização de issues.',
    status: 'QA Externo (POC II — UFS)',
    categories: ['QA'],
    stack: ['Session-Based Testing', 'Exploratory Charters', 'GitHub Issues', 'QA'],
    overview:
      'Validação externa do sistema AFIRMAtivo desenvolvido por outra equipe na UFS, simulando o ciclo de revisão e qualidade entre times.',
    problem:
      'Garantir cobertura de cenários críticos, clareza na reprodução de falhas e rastreabilidade das correções antes da entrega.',
    architecture: [
      'Definição de módulos de Session-Based Testing e Exploratory Charters focados em gestão de usuários e fluxos centrais.',
      'Padronização de templates de issues no GitHub para bugs e melhorias.',
    ],
    decisions: [
      'Separação entre investigação exploratória e registro estruturado de evidências para acelerar o triaging do time de desenvolvimento.',
    ],
  },
];

export const STACK_GROUPS = [
  {
    title: 'Front-end',
    items: ['React', 'TypeScript', 'Vite', 'Material-UI', 'CSS3 (Variáveis)'],
  },
  {
    title: 'Back-end',
    items: ['C#', '.NET', 'FastEndpoints', 'Entity Framework Core', 'APIs REST'],
  },
  {
    title: 'Automação & Integração',
    items: ['Python', 'Playwright', 'n8n', 'Webhooks', 'IA'],
  },
  {
    title: 'Banco de Dados & DevOps',
    items: ['PostgreSQL', 'Docker', 'Docker Compose', 'Git', 'GitHub Actions'],
  },
  {
    title: 'Qualidade & Arquitetura',
    items: ['Session-Based Testing', 'Vertical Slices', 'Multitenancy'],
  },
];

export const TIMELINE = [
  {
    org: 'SEBRAE-SE',
    role: 'Estagiário em Desenvolvimento',
    period: '02/2025 – Atual',
    description:
      'Desenvolvimento e manutenção de aplicações web, APIs, RPA em Python/Playwright em produção e integrações com n8n e IA.',
  },
  {
    org: 'SofTeam',
    role: 'Assessor de Projetos / Desenvolvedor Full Stack',
    period: '05/2025 – Atual',
    description:
      'Desenvolvimento na plataforma Softools, documentação técnica e aplicação de boas práticas de engenharia de software.',
  },
  {
    org: 'Universidade Federal de Sergipe (UFS)',
    role: 'Graduação em Engenharia de Computação',
    period: '07/2022 – Em andamento',
    description:
      'Projetos práticos em POC I e II (TransfereObras e atuação em QA no sistema AFIRMAtivo).',
  },
];