# juanzin

Blog + portfólio do Juan Andrade, bilíngue (PT/EN), com cara de internet anos 2000.
Especificação completa em [SPEC.md](SPEC.md).

## Rodar

```bash
npm install
npm run dev       # http://localhost:4321 com hot reload (rascunhos aparecem)
npm run build     # gera dist/
npm run preview   # serve o dist/ gerado
```

Node ≥ 22.12 (Astro 6). Para usar o Astro 7 depois, é preciso Node ≥ 22.23.

## Onde editar

| O quê | Arquivo |
|---|---|
| Nome, links, avatar, CV, e-mail | `src/site.config.ts` |
| Textos da interface | `src/i18n/ui.ts` |
| Rotas traduzidas (sobre/about…) | `ROUTES` em `src/i18n/ui.ts` |
| Posts | `src/content/blog/{pt,en}/<slug>.md` |
| Sobre / now / uses | `src/content/pages/{sobre,now,uses}/{pt,en}.md` |
| Projetos | `src/data/projects.yaml` |
| Botões 88x31 | `src/data/links.yaml` + imagens em `public/buttons/` |
| Temas e visual | `src/styles/global.css` |

### Novo post

```yaml
---
title: Título
description: Resumo de 1–2 frases (vira meta description e prévia no LinkedIn)
pubDate: 2027-01-05
tags: [go, cloudflare]
translationKey: mesmo-valor-nas-duas-linguas
draft: false
---
```

- Mesmo `translationKey` em `pt/` e `en/` liga as duas versões (hreflang + link "também disponível em…").
- Post só em uma língua aparece na outra com o selo "disponível só em português/English".
- `draft: true` só aparece no `npm run dev`.

## Deploy (Cloudflare)

1. Suba o repo para o GitHub (`juan-20/juanzin`, público).
2. Na Cloudflare: **Workers & Pages → Create → Pages → Connect to Git**.
3. Build command `npm run build`, output `dist`, variável `NODE_VERSION=22`.
4. Opcional: `GITHUB_TOKEN` (somente leitura de repos públicos) para não bater no limite da API ao buscar estrelas.
5. Quando tiver domínio: `SITE_URL=https://seudominio` nas variáveis de build.

## Pendências

Veja a seção 14 do [SPEC.md](SPEC.md). Tudo marcado com `PLACEHOLDER` ou `TODO` no conteúdo precisa ser trocado.
