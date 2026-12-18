---
title: sobre mim
description: Juan Andrade, engenheiro de software backend em Belo Horizonte. Node.js, TypeScript, NestJS, MongoDB, Redis e AWS.
---

Oi, eu sou o Juan Andrade. Na internet uso o apelido juanzin.

Sou engenheiro de software backend e moro em Belo Horizonte. Gosto dos problemas que só aparecem em escala: permissões, cache, filas e sistemas que precisam continuar de pé quando uma dependência cai.

Comecei em 2020 como estagiário de front-end e, em 6 anos, fui do React ao backend distribuído. Nesse caminho entreguei funcionalidades para uma plataforma com mais de 70 mil usuários, desenhei um controle de acesso por função do banco de dados à interface e evitei que a falha de um cache travasse 185 rotas de uma API.

## com o que eu trabalho

No dia a dia uso Node.js e TypeScript (Express e NestJS), com MongoDB, Redis e filas na AWS (SQS), e React no front. Também já trabalhei com React Native, Fastify, Next.js, PostgreSQL, Docker, Azure e IBM Cloud.

Escrevo a spec antes do código, cubro com testes unitários, de integração e E2E, libero aos poucos com feature flags e meço antes de otimizar. Hoje estudo como usar IA (Claude Code e MCPs) no ciclo inteiro, do discovery ao code review.

## experiência

### SEEDZ, engenheiro de software

Agosto de 2025 até hoje. Belo Horizonte, híbrido.

Cuido do backend da plataforma de fidelidade do agronegócio.

- Desenhei e implementei o controle de acesso da nova plataforma B2B. Antes, qualquer usuário logado via e gerenciava a lista de usuários da empresa; agora cada cliente define permissões por função, e revogar um acesso vale na hora.
- Uma queda do Redis travaria 185 rotas. Limitei a espera a 500 ms, com fallback em memória, sem mexer em nenhum dos 361 pontos que usam feature flags.
- Adaptei 5 serviços ao CNPJ alfanumérico da Receita, para que cadastro e primeiro acesso, importações, campanhas e Pix aceitem empresas com o novo formato.
- Impedi o pagamento duplicado de boletos: um novo pagamento fica bloqueado enquanto outro do mesmo código de barras ainda está em processamento.

### Kukac, desenvolvedor de software

Agosto de 2022 a agosto de 2025. Remoto.

Aplicações web com React, Node.js, NestJS e Fastify, microsserviços e APIs REST, bancos PostgreSQL, MySQL e MongoDB, testes com Jest e Cypress e pipelines de CI/CD com Docker, GitHub Actions e IBM Cloud.

### Kukac, estagiário de front-end

Novembro de 2020 a agosto de 2022.

Interfaces com React e Angular e APIs em Node.js e Express.

## formação

**PUC Minas**, Análise e Desenvolvimento de Sistemas, de 2023 a 2025. No TCC, o Cultivo do Bem, liderei a arquitetura e o desenvolvimento de um PWA para pequenos agricultores, feito com React, TypeScript e Convex, com notificações push e análise de fotos da plantação com IA. O projeto chamou a atenção da Embrapa.

**Colégio COTEMIG**, desenvolvimento web e mobile, de 2018 a 2020.

## fora do trabalho

Gosto de tirar ideias do papel: já fiz um app de status do metrô de São Paulo em um dia. Também já dei aula de programação para crianças no Code Club.

## contato

Quer trocar ideia sobre backend, arquitetura ou IA no desenvolvimento? Me chama no [LinkedIn](https://www.linkedin.com/in/juan-andrade200/). Meu código fica no [GitHub](https://github.com/juan-20).
