# juanzin — Especificação do blog/portfólio

> Status: **rascunho para aprovação** · 2026-12-17
> Nada de código antes desta spec ser aprovada.

## 1. Visão

Blog + portfólio pessoal de **Juan Andrade** ("juanzin"), bilíngue (PT/EN), com estética indie web dos anos 2000 (Neocities + omg.lol), mas que um recrutador entende em 30 segundos: **quem é, o que faz, projetos, contato** — tudo visível sem rolar a home.

Posts semanais nascem de uma automação com Claude que propõe pautas, escreve o post e abre um PR para revisão. O mesmo conteúdo alimenta o LinkedIn.

## 2. Decisões fechadas

| Área | Decisão |
|---|---|
| Público | Recrutador-first; retrô é a roupa, não a estrutura |
| Visual | Híbrido: card de perfil estilo omg.lol + roupa Neocities (fundo com padrão, janelas Win98, botões 88x31, widgets na sidebar) |
| Responsivo | Sim. Desktop fiel ao retrô; no mobile a sidebar desce para baixo do conteúdo |
| Temas | 2 no lançamento (claro Win98/Blogspot + escuro), com seletor |
| Marca | **juanzin** como marca; nome real no perfil e no `<title>` ("juanzin — Juan Andrade") |
| Stack | Astro + `@astrojs/cloudflare` (páginas pré-renderizadas, só as rotas `/api/*` rodam no servidor) |
| Hospedagem | Cloudflare (Workers/Pages + D1). Domínio próprio a comprar |
| i18n | `/pt/` (padrão) e `/en/`; post pode existir numa língua só, com aviso; tradução rascunhada por IA e revisada |
| Projetos | Curadoria manual em arquivo; estrelas/linguagem/último push buscados no build |
| Widgets | Contador de visitas real (só visual), música mais ouvida (~4 semanas) via Spotify (era Last.fm), comentários giscus, RSS, botões 88x31/webring |
| Fora | Guestbook, player MIDI |
| Páginas extras | `/now`, `/uses`, CV em PDF |
| SEO | Completo: HTML semântico, hreflang, sitemap, RSS por idioma, JSON-LD, OG images automáticas |
| Movimento | Tudo animado respeita `prefers-reduced-motion` |
| Analytics | PostHog **com cookies + banner de consentimento** (retrô) |
| Escrita | Markdown no repo + git; CMS só se fizer falta |
| Automação | GitHub Actions: segunda → Issue com 3 pautas → você comenta `/pauta N` → Claude abre PR → merge publica |

## 3. Identidade visual

- **Estrutura** (omg.lol): card de perfil centralizado no topo da home — avatar, nome, uma linha do que faz, links (GitHub, LinkedIn, e-mail, CV).
- **Roupa** (Neocities): fundo com padrão repetido, conteúdo dentro de "janelas" estilo Windows 98 (barra de título com botões `_ □ ×`), bordas chanfradas, GIFs pequenos, cursor customizado opcional, marquee pontual.
- **Tipografia**: fonte pixel só em títulos, barras de janela e widgets. Texto corrido em fonte legível, 16px+. Fontes self-hosted.
- **Temas** via `data-theme` + CSS custom properties; padrão segue `prefers-color-scheme`; escolha salva em `localStorage`; script inline no `<head>` para não piscar o tema errado.
  - `win98` (claro): cinza Win98, azul de barra de título, fundo com padrão.
  - `noite` (escuro): fundo estrelado/escuro, acentos neon discretos.
- **Botão 88x31 do próprio site** para outros linkarem.
- Avatar: foto real e/ou versão pixelada (pendente).

## 4. Mapa do site

Cada rota existe em `/pt/...` e `/en/...` (slugs podem ser traduzidos).

| Rota | Conteúdo |
|---|---|
| `/` | Redireciona para `/pt/` |
| `/{lang}/` | Home (ver §5) |
| `/{lang}/sobre` · `/about` | Bio longa, stack, experiência, foto, download do CV |
| `/{lang}/projetos` · `/projects` | Grade de projetos curados; destaques primeiro |
| `/{lang}/blog` | Lista de posts, arquivo por mês/ano, tags |
| `/{lang}/blog/[slug]` | Post + comentários giscus + link para versão na outra língua |
| `/{lang}/blog/tags/[tag]` | Posts por tag |
| `/{lang}/now` | O que está fazendo/estudando/lendo agora |
| `/{lang}/uses` | Setup, ferramentas, hardware |
| `/{lang}/links` | Botões 88x31 de amigos/sites, webrings |
| `/{lang}/rss.xml` | Feed por idioma |
| `/cv-juan-andrade-{pt,en}.pdf` | Currículo |
| `/api/counter` | Contador de visitas (servidor) |
| `/api/music` | Mais ouvida das últimas ~4 semanas (servidor, Spotify) |
| `/404` | 404 temática ("Esta página não pôde ser exibida" estilo IE6) |

## 5. Home

```
┌──────────────────────────────────────────────────────────────┐
│ [barra: juanzin.exe]            [PT|EN]  [tema ▾]            │
├──────────────────────────────────────────────┬───────────────┤
│  ┌─ card de perfil ────────────────────────┐ │ ♫ ouvindo     │
│  │ avatar  Juan Andrade                    │ │  (música)     │
│  │         eng. software backend           │ │               │
│  │ [GitHub] [LinkedIn] [e-mail] [CV]       │ │ /now resumo   │
│  └─────────────────────────────────────────┘ │               │
│  ┌─ últimos posts ─────────────────────────┐ │ arquivo       │
│  │ 3–5 posts (data, título, resumo, tags)  │ │ por mês       │
│  └─────────────────────────────────────────┘ │               │
│  ┌─ projetos em destaque ──────────────────┐ │ tags          │
│  │ 3–4 cards                               │ │               │
│  └─────────────────────────────────────────┘ │ visitas:      │
│                                              │ [0 0 1 2 3 4] │
├──────────────────────────────────────────────┴───────────────┤
│ botões 88x31 · webring ← → · RSS · © juanzin                  │
└──────────────────────────────────────────────────────────────┘
```

No mobile: card → posts → projetos → widgets → rodapé.

## 6. Internacionalização

- Astro i18n nativo, `locales: ['pt', 'en']`, `defaultLocale: 'pt'`, `prefixDefaultLocale: true`.
- Textos de interface em `src/i18n/{pt,en}.json`.
- Posts ligados entre línguas por `translationKey` no frontmatter.
- Se o post não existe na outra língua: ele aparece na listagem da outra língua com selo "🇧🇷 disponível só em português" / "🇺🇸 only in English"; o seletor de idioma leva para o post original.
- Sobre, projetos, now e uses: **sempre** nas duas línguas.

## 7. Conteúdo

### Estrutura

```
src/content/
  blog/
    pt/<slug>.md
    en/<slug>.md
  projects.yaml
  now/{pt,en}.md
  uses/{pt,en}.md
  links.yaml          # botões 88x31 e webrings
content/
  ideias.md           # backlog de pautas para a automação
public/
  buttons/            # imagens 88x31
  cv-juan-andrade-pt.pdf
  cv-juan-andrade-en.pdf
```

### Frontmatter de post

```yaml
title: "Como migrei X para Y"
description: "Resumo de 1–2 frases (vira meta description e prévia)"
pubDate: 2027-01-05
updatedDate: 2027-01-07        # opcional
tags: [go, cloudflare]
translationKey: migrei-x-para-y
draft: false
formato: blog-longo            # blog-longo | linkedin-longo (definido na pauta)
linkedinUrl: https://...       # opcional, preenchido depois de postar
cover: ./cover.png             # opcional; sem cover, usa a OG gerada
```

### `projects.yaml`

```yaml
- repo: juan-20/rpg-financial
  featured: true
  order: 1
  title: { pt: "RPG Financial", en: "RPG Financial" }
  description:
    pt: "Gerencia inventário e moedas de grupos de D&D."
    en: "Manages D&D party inventory and coins."
  tags: [nextjs, typescript]
  demo: https://...             # opcional
  image: ./rpg-financial.png    # opcional
```

No build, para cada `repo`: estrelas, linguagem principal e data do último push via API do GitHub (com `GITHUB_TOKEN` para não bater no limite de requisições). Um Action diário dispara rebuild via deploy hook da Cloudflare para manter os números frescos.

## 8. Widgets e backend

| Widget | Implementação |
|---|---|
| **Contador** | `/api/counter` incrementa e devolve o total. Armazenado em **D1** (não KV: o plano grátis do KV só aceita 1.000 escritas/dia, o que estoura com tráfego modesto). Sem cookie nem IP salvo. Exibido em dígitos estilo odômetro. |
| **Música** | `/api/music` usa a API do Spotify com a conta do Juan: `me/top/tracks?time_range=short_term&limit=1`, o período mais curto que a API oferece (~4 semanas, sem contagem de plays). Escopo `user-top-read`. Refresh token em segredo; access token (1h) e eventual refresh token novo ficam na tabela `kv` do D1. Cache de 1h na borda. **Histórico (dez/2026):** a API de leitura do Last.fm passou a exigir Pro; o ListenBrainz foi testado, mas dependia de alimentar a conta à parte. |
| **Comentários** | giscus (GitHub Discussions do repo do site); tema CSS customizado retrô; idioma segue a página; carrega só ao rolar até ele. Exige repo **público** com Discussions ligado. |
| **PostHog** | Não carrega/não grava cookie antes do consentimento. Banner = janela de diálogo Win98 com **[Aceitar]** e **[Recusar]** do mesmo peso (exigência LGPD). Aceitar → captura com cookies; recusar → nada. Escolha salva e alterável no rodapé ("privacidade"). Session replay ligado com mascaramento de inputs. |
| **Tema** | Seletor na barra superior; ver §3. |

## 9. SEO

- HTML semântico (`header`, `nav`, `main`, `article`, `aside`, `footer`); nada de `<table>` para layout; o retrô fica só no CSS.
- `<link rel="alternate" hreflang="pt|en|x-default">` em toda página com par.
- `@astrojs/sitemap` com i18n; `robots.txt`.
- RSS por idioma (`@astrojs/rss`), com `<link rel="alternate" type="application/rss+xml">`.
- JSON-LD: `Person` (home/sobre, com `sameAs` GitHub e LinkedIn), `BlogPosting` (posts), `BreadcrumbList`.
- OG images geradas no build (Satori) em estilo janela Win98 com título do post; 1200×630.
- URLs canônicas; títulos `Post — juanzin`.
- Metas: Lighthouse ≥ 95 em Performance, Acessibilidade, Boas práticas e SEO.

## 10. Acessibilidade e performance

- Contraste AA nos dois temas (inclusive texto sobre fundo com padrão).
- `prefers-reduced-motion`: desliga marquee, cursor customizado, GIFs animados (troca por frame estático) e transições.
- Nada decorativo bloqueia o conteúdo: widgets carregam depois, com espaço reservado (sem pulo de layout).
- JS só onde precisa (tema, widgets, consentimento, giscus) como ilhas do Astro.
- Navegação por teclado completa; foco visível estilo "pontilhado Win98".

## 11. Automação de posts

### Fluxo

```
seg 09:00 BRT ─► Action "pautas" ─► Claude lê:
                                     • content/ideias.md
                                     • atividade do juan-20 no GitHub (7 dias)
                                     • tendências da área (busca web)
                                     • posts já publicados (evitar repetir)
                                   ─► abre Issue [pauta] com 3 opções
                                      (título, ângulo, fontes, formato sugerido)

você comenta "/pauta 2 [instruções opcionais]"
              ─► Action "escrever-post" ─► Claude escreve:
                                            • blog/pt/<slug>.md
                                            • blog/en/<slug>.md
                                            • texto do LinkedIn (na descrição do PR)
                                          ─► abre PR "Closes #N"

texto pronto: New issue → "Post em português" (label post-pt)
              ─► Action "traduzir-post" ─► Claude monta:
                                            • blog/pt/<slug>.md (texto do autor, só correções evidentes)
                                            • blog/en/<slug>.md (tradução)
                                          ─► abre PR "Closes #N"

revisão: comentários "@claude ..." no PR ─► Claude ajusta no mesmo PR
merge ─► Cloudflare publica ─► Issue fecha ─► você posta no LinkedIn
```

### Detalhes

- Workflows: `.github/workflows/pautas.yml` (cron `0 12 * * 1`), `escrever-post.yml` (`issue_comment` com `/pauta`), `traduzir-post.yml` (Issue com label `post-pt`, ou manual com o número da Issue), `claude-pr.yml` (menções em PR).
- Motor: `anthropics/claude-code-action@v1` autenticado com a sua assinatura (`CLAUDE_CODE_OAUTH_TOKEN`, gerado com `claude setup-token`). Sem chave de API paga à parte.
- **Segurança**: só ações do usuário `juan-20` disparam as Actions. O Claude não tem Bash nos fluxos de post: só lê o repo, escreve arquivos e (nas pautas e no /pauta) pesquisa na web. Quem abre o PR é o script `.github/scripts/abrir-pr.sh`, que recusa qualquer mudança fora de 1 post novo em `pt/` + 1 em `en/`, depois de o build validar o frontmatter.
- Sem guia de voz por enquanto. As regras de arquivo, frontmatter e tradução ficam em `.github/prompts/regras-post.md`; os prompts de cada etapa ficam dentro dos próprios workflows.
- `formato` decidido por pauta: `blog-longo` (artigo completo no blog, gancho curto no LinkedIn) ou `linkedin-longo` (post denso no LinkedIn, versão enxuta/arquivo no blog).
- Dica para o LinkedIn: link do blog no primeiro comentário, não no corpo do post.

## 12. Infra

| Item | Valor |
|---|---|
| Repo | novo, **público** (necessário para o giscus), ex.: `juan-20/juanzin` |
| Deploy | Cloudflare conectada ao repo; `main` → produção, PRs → preview |
| Banco | D1 `juanzin` (tabela `counter`) |
| Secrets Cloudflare | `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`, `SPOTIFY_REFRESH_TOKEN` |
| Variáveis públicas | `PUBLIC_POSTHOG_KEY`, `PUBLIC_POSTHOG_HOST` |
| Secrets GitHub | `CLAUDE_CODE_OAUTH_TOKEN`, `CF_DEPLOY_HOOK` |
| Domínio | a comprar (Cloudflare Registrar); até lá, subdomínio gratuito da Cloudflare |

## 13. Fases

1. **v1: site estático.** Projeto Astro, os 2 temas e o layout, home, sobre, projetos (com placeholders), blog com i18n, now, uses, links, 404, SEO completo, OG, RSS, deploy na Cloudflare.
2. **v2: widgets dinâmicos.** Contador (D1), música (Spotify), giscus, PostHog + banner, rebuild diário dos dados do GitHub.
3. **v3: automação de posts.** Arquivo de voz e prompts, os 3 workflows, teste de ponta a ponta com uma pauta real.
4. **Lançamento.** Domínio, conteúdo real (bio, foto, CV, repos), checklist (Lighthouse, links quebrados, hreflang, OG no LinkedIn Post Inspector).

## 14. Pendências do Juan

- [ ] Escolher os repos do portfólio e quais são destaque (candidatos no §15)
- [ ] Bio curta (1 linha) e longa, em PT; a IA rascunha o EN
- [ ] Foto e/ou avatar pixelado
- [ ] CV em PDF (PT e EN)
- [ ] Comprar o domínio (candidatos: `juanzin.dev`, `juanzin.com.br`; checar disponibilidade)
- [ ] Criar o app no Spotify e rodar `npm run spotify:auth`
- [ ] Criar o projeto no PostHog (região US ou EU)
- [ ] E-mail de contato público (qual?)
- [ ] O texto do LinkedIn sai em PT, EN ou ambos?
- [ ] Webrings que quer entrar e sites para os botões 88x31
- [ ] Reaproveitar o repo antigo `portfolio-juan` (Astro, 2023) ou começar do zero? Recomendo do zero, num repo novo.

## 15. Candidatos a projeto (repos públicos de `juan-20`)

Pré-seleção por recência, originalidade e substância. Muitos repos não têm descrição, então a curadoria vai precisar de texto novo de qualquer forma.

| Repo | Ling. | Último push | Observação |
|---|---|---|---|
| zephyr-mf-demo | TS | 2026-11 | Microfrontends; o mais recente |
| houro | TS | 2025-09 | sem descrição |
| territory | TS | 2025-08 | sem descrição |
| life0 | TS | 2025-05 | Todos + calendário |
| metro-uptime | TS | 2025-03 | Monitoramento de uptime? |
| rpg-financial | TS | 2024-12 | Inventário/moedas de grupos de D&D |
| google-photos-clone | TS | 2024-07 | |
| pdf-generator | Go | 2024-01 | Mostra Go |
| RPG | TS | 2024-02 | ★2, site de mesa de RPG |
| Blog-prisma | TS | 2023-11 | Next 13 + Prisma + Postgres |
| Tinder-clone | JS | 2023-08 | ★2, React Native com match e chat em tempo real |
| GoRest | Go | 2023-06 | Go + Supabase |
| last.fm | Svelte | 2023-06 | Combina com o widget do site |
| Copa | TS | 2022-11 | API fullstack de apostas |
| Airbnb-clone | TS | 2022-07 | ★6, o mais estrelado |

Repos de curso (NLW, Ignite, Alura) e exercícios de 2020–2021 ficam de fora, ou entram num "arquivo/museu" bem anos 2000 ("meus primeiros sites") se você quiser.
