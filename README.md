# Portfólio — Edvaldo dos Santos

Site de portfólio de Edvaldo dos Santos, estagiário em Desenvolvimento Full Stack e estudante de Engenharia de Computação na UFS. Apresenta projetos acadêmicos e profissionais com foco em arquitetura, decisões técnicas e resultados, além de stack, trajetória e contato.

## Funcionalidades

- Filtro de projetos por categoria (Full Stack, Automação & IA, Arquitetura, QA).
- Modal com detalhes de cada projeto: problema, arquitetura, decisões técnicas e stack.
- Tema claro/escuro com persistência em `localStorage` e respeito à preferência do sistema na primeira visita.
- Navegação responsiva com menu mobile, acessível por teclado.
- Carrosséis horizontais com *scroll-snap* e setas discretas nas bordas para os cards de projetos, destaques e stack em telas menores (grid tradicional no desktop).
- Modal acessível (`role="dialog"`, `aria-labelledby`, foco inicial, *focus trap*, fechamento por `Escape` e retorno de foco).
- Cópia rápida do e-mail e link para download do currículo.

## Stack

React 19 · TypeScript · Vite · CSS com variáveis e temas · Lucide Icons · Oxlint

## Como executar

Requisitos: Node.js e npm.

```bash
npm install
npm run dev
```

Para validar e gerar a versão de produção:

```bash
npm run lint
npm run build
npm run preview
```

## Estrutura

```text
src/
├── components/            # Seções e componentes de UI
├── data/portifolioData.ts # Perfil, projetos, stack e trajetória (conteúdo editável)
├── styles/global.css      # Design tokens, temas e responsividade
├── App.tsx                # Estado de tema, filtro e modal
└── main.tsx               # Entrada da aplicação
public/
├── Edvaldo_CV.pdf         # Currículo para download
└── favicon.svg
```

Para atualizar o conteúdo do site, edite `src/data/portifolioData.ts`.

## Links

- GitHub: https://github.com/edJrSts
- LinkedIn: https://linkedin.com/in/edvaldo-dos-santos-7062a5217
