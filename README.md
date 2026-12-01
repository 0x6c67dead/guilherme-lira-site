# guilherme-lira-site

Site pessoal / SPA — marca "CrabG" (Guilherme Lira). Vitrine de projetos, stack
técnica e estudos (dev full-stack + segurança ofensiva). Pensado como ponto de
partida: hoje é portfólio pra oportunidades CLT/PJ, com espaço pra crescer em
direção a uma marca pessoal mais forte (comunidade, palestras, blog).

> Um projeto de newsletter/blog separado está nos planos, mas **não** faz
> parte deste repositório.

## Stack

- Vite + React + TypeScript
- Tailwind CSS 4
- lucide-react (ícones genéricos) + SVGs de marca inline (GitHub/LinkedIn,
  removidos do lucide por licenciamento)

## Rodando localmente

```bash
yarn install
yarn dev
```

## Pendências antes de publicar

- [ ] Preencher links reais em `src/data/contact.ts` (email, LinkedIn) —
      marcados com `TODO(guilherme)`.
- [ ] Revisar a bio em `src/data/profile.ts` (saída do `whoami`) — hoje é
      um rascunho de estrutura. O site é bilíngue: revisar as versões `pt` e `en`.
- [ ] Revisar/curar a lista de projetos em destaque (`src/data/projects.ts`).
- [ ] Decidir domínio e hospedagem (Vercel/Netlify/Cloudflare Pages).

## Ideias em avaliação

Easter eggs e recursos do terminal que agradaram mas ainda estão em aberto:

- [ ] Histórico com ↑/↓ como no bash (hoje as setas navegam o menu; daria pra
      usá-las no histórico quando houver texto digitado).
- [ ] `exploit` / `msfconsole` — banner falso do Metasploit.
