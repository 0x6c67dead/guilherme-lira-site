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
npm install
npm run dev
```

## Pendências antes de publicar

- [ ] Preencher links reais em `src/components/Hero.tsx` e `src/components/Contact.tsx`
      (email, LinkedIn) — marcados com `TODO(guilherme)`.
- [ ] Revisar o texto da seção "Sobre" (`src/components/About.tsx`) — hoje é
      um rascunho de estrutura.
- [ ] Revisar/curar a lista de projetos em destaque (`src/data/projects.ts`).
- [ ] Decidir domínio e hospedagem (Vercel/Netlify/Cloudflare Pages).
