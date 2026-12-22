# Regras para escrever posts do juanzin

Lidas pelos workflows de automação (pautas, /pauta e tradução). Não há guia de voz:
escreva de forma direta, em primeira pessoa, sem floreio e sem frases de efeito.

## Onde ficam os arquivos

- Português: `src/content/blog/pt/<slug>.md`
- Inglês: `src/content/blog/en/<slug-em-ingles>.md`
- Os dois arquivos usam o MESMO `translationKey` (é ele que liga as duas versões).
- Slug: minúsculo, sem acento, palavras separadas por hífen, até ~6 palavras.
  O slug em inglês é a tradução do slug em português.
- Não mexa em nenhum outro arquivo do repositório.

## Frontmatter (obrigatório, YAML)

```yaml
---
title: Título do post
description: Resumo de 1 ou 2 frases. Vira meta description e prévia na listagem.
pubDate: AAAA-MM-DD        # a data de hoje
tags: [astro, cloudflare]  # 1 a 4, minúsculas, sem acento; reaproveite tags que já existem
translationKey: mesmo-valor-nos-dois-arquivos
formato: blog-longo        # blog-longo | linkedin-longo
---
```

- Não use `draft`, `updatedDate`, `linkedinUrl` nem `cover`.
- Se o título ou a descrição tiverem dois-pontos, coloque entre aspas.
- Tag que é só número vai entre aspas (ex.: `'2000'`).

## Corpo

- Markdown simples: parágrafos, `##` para seções (nunca `#`, o título já é o h1), listas, blocos de código com linguagem.
- Links com URL completa. Imagens não são suportadas pela automação.
- Fatos, números e nomes só se vierem da pauta, do texto do autor ou de fonte que você realmente leu.
  Na dúvida, deixe de fora. Nunca invente experiência pessoal do autor.

## Tradução (EN)

- Traduza o sentido, não palavra por palavra. Termos técnicos ficam como são usados em inglês.
- Mantenha a mesma estrutura de seções, os mesmos links e os mesmos blocos de código
  (traduza só os comentários dentro do código, se houver).
- `title`, `description` e `tags` traduzidos; `pubDate`, `translationKey` e `formato` iguais.
