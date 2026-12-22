# juanzin

Blog + portfólio do Juan Andrade, bilíngue (PT/EN), com cara de internet anos 2000.
Especificação completa em [SPEC.md](SPEC.md).

## Rodar

Precisa de Node ≥ 22.19 (o wrangler exige). Com nvm-windows: `nvm use 22.24.0` (a versão está no `.nvmrc`).

```bash
npm install
cp .dev.vars.example .dev.vars   # e preencha o app do Spotify (veja abaixo)
npm run db:migrate               # cria a tabela do contador no D1 local
npm run dev                      # http://localhost:4321 (rascunhos aparecem)
npm run build && npm run preview # o site como vai rodar no Worker
```

As páginas são todas pré-renderizadas. Só `src/pages/api/` roda no Worker:

| Rota | O que faz |
|---|---|
| `GET /api/music` | música mais ouvida no Spotify nas últimas ~4 semanas (cache de 1h na borda) |
| `GET/POST /api/visits` | contador de visitas no D1 (POST só do próprio domínio, 1x por sessão) |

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

## Deploy (Cloudflare Workers + GitHub Actions)

O workflow [.github/workflows/deploy.yml](.github/workflows/deploy.yml) faz build e deploy a cada push na `main`
e uma vez por dia (para atualizar estrelas e datas dos projetos do GitHub). Configuração, uma vez só:

1. Suba o repo para o GitHub (`juan-20/juanzin`, público).
2. `npx wrangler login` e `npx wrangler d1 create juanzin`. Copie o `database_id` para o [wrangler.jsonc](wrangler.jsonc).
3. Música da sidebar (Spotify; o dono do app precisa ser Premium):
   1. Em https://developer.spotify.com/dashboard crie um app, com Redirect URI `http://127.0.0.1:8888/callback`
      e a API "Web API" marcada. Copie Client ID e Client Secret para o `.dev.vars`.
   2. `npm run spotify:auth` abre o Spotify, você autoriza e o refresh token vai para o `.dev.vars`.
   3. `npm run spotify:secrets` envia os 3 segredos para o Worker.
   4. Opcional: a URL do perfil que o passo 2 mostra vai em `links.spotify` no [site.config.ts](src/site.config.ts).
4. No GitHub, em **Settings → Secrets and variables → Actions**:
   - Secrets: `CLOUDFLARE_API_TOKEN` (template "Edit Cloudflare Workers") e `CLOUDFLARE_ACCOUNT_ID`.
   - Variables: `SITE_URL` (quando tiver domínio), `PUBLIC_POSTHOG_KEY` e, se usar a região EU, `PUBLIC_POSTHOG_HOST=https://eu.i.posthog.com`.
5. Comentários: ligue Discussions no repo, instale o app https://github.com/apps/giscus, pegue `repoId` e `categoryId`
   em https://giscus.app e preencha `GISCUS` em [src/site.config.ts](src/site.config.ts).

Sem `PUBLIC_POSTHOG_KEY` o banner de cookies nem aparece. Sem os ids do giscus, a janela de comentários some.

**Migrations do D1** não rodam no CI (o token só tem permissão de Workers). Ao criar uma nova em `migrations/`,
aplique na mão, antes do push que depende dela:

```sh
npx wrangler d1 migrations apply juanzin --remote
```

## Posts com o Claude (GitHub Actions)

Três jeitos de um post nascer, todos terminando num PR para você revisar. O merge publica.

| Fluxo | Como começa | Workflow |
| --- | --- | --- |
| Pautas da semana | Toda segunda 09:00 (BRT) abre uma Issue `[pauta]` com 3 opções | [pautas.yml](.github/workflows/pautas.yml) |
| Escrever uma pauta | Você comenta `/pauta N [instruções]` na Issue de pautas | [escrever-post.yml](.github/workflows/escrever-post.yml) |
| Texto seu em PT | **New issue → Post em português**, cola o texto; ele traduz para EN | [traduzir-post.yml](.github/workflows/traduzir-post.yml) |
| Ajustes no PR | Comente `@claude <pedido>` no PR do post | [claude-pr.yml](.github/workflows/claude-pr.yml) |

- Regras de arquivo, frontmatter e tradução: [.github/prompts/regras-post.md](.github/prompts/regras-post.md).
- Backlog de ideias para as pautas: [content/ideias.md](content/ideias.md).
- Só ações do usuário `juan-20` disparam os workflows. O PR só abre se o Claude tiver criado
  exatamente 1 post em `pt/` e 1 em `en/`, nada fora disso, e o build passar.

Configuração, uma vez só:

1. Gere o token da sua assinatura com `claude setup-token` e cadastre sem colar em lugar nenhum:
   `gh secret set CLAUDE_CODE_OAUTH_TOKEN --repo juan-20/juanzin`.
2. Em **Settings → Actions → General → Workflow permissions**, marque
   "Allow GitHub Actions to create and approve pull requests" (os workflows abrem o PR com o token do Actions).
3. Só para o `@claude` nos PRs: instale o app https://github.com/apps/claude no repo.
4. Os labels `pauta` e `post-pt` já existem no repo.

## Pendências

Veja a seção 14 do [SPEC.md](SPEC.md). Tudo marcado com `PLACEHOLDER` ou `TODO` no conteúdo precisa ser trocado.
