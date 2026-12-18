---
title: Olá, novo mundo
description: Fiz um site pessoal com cara de blog antigo. Aqui conto por que e como ele funciona.
pubDate: 2026-12-17
tags: [astro, '2000']
translationKey: ola-mundo
---

<!-- PLACEHOLDER: primeiro post de exemplo, revise com a sua voz -->

Este é o primeiro post do juanzin.

Eu queria um lugar meu para juntar projetos e textos, e não queria que ele parecesse mais um portfólio de template. A referência foram os blogs que eu lia antigamente, com contador de visitas, links na lateral e janelas do Windows 98. Por baixo é um site atual: abre rápido e funciona no celular.

## o que vai ter aqui

Um post por semana sobre o que eu estiver construindo ou estudando, ou sobre qualquer coisa que eu ache legal. Os mesmos assuntos também vão para o LinkedIn, às vezes num formato mais curto.

Além dos posts tem a lista de projetos, com o código no GitHub, e uma página [/now](/pt/now/) que eu atualizo quando muda alguma coisa na minha rotina.

## como foi feito

O Astro gera as páginas e a Cloudflare serve tudo. Os posts são arquivos Markdown no repositório, então publicar um texto novo é criar um arquivo e abrir um PR.

As poucas partes dinâmicas rodam num Worker: o contador de visitas, que fica num banco D1, e o widget que mostra o que estou ouvindo no Spotify. Esse widget ia usar o Last.fm, mas no meio do caminho a API deles passou a exigir assinatura Pro e eu troquei de fonte.

Se você usa leitor de RSS, o feed é [este aqui](/pt/rss.xml).
