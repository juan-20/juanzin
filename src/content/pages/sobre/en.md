---
title: about me
description: Juan Andrade, backend software engineer in Belo Horizonte, Brazil. Node.js, TypeScript, NestJS, MongoDB, Redis and AWS.
---

Hi, I'm Juan Andrade. Online I go by juanzin.

I'm a backend software engineer living in Belo Horizonte, Brazil. I like the problems that only show up at scale: permissions, caching, queues and systems that have to stay up when a dependency goes down.

I started in 2020 as a front-end intern and, over 6 years, went from React to distributed backends. Along the way I shipped features for a platform with more than 70 thousand users, designed role-based access control from the database to the UI, and kept a cache failure from taking down 185 routes of an API.

## what I work with

Day to day I use Node.js and TypeScript (Express and NestJS), with MongoDB, Redis and queues on AWS (SQS), and React on the front end. I've also worked with React Native, Fastify, Next.js, PostgreSQL, Docker, Azure and IBM Cloud.

I write the spec before the code, cover it with unit, integration and E2E tests, roll out gradually behind feature flags and measure before optimizing. These days I'm studying how to use AI (Claude Code and MCPs) across the whole cycle, from discovery to code review.

## experience

### SEEDZ, software engineer

August 2025 to now. Belo Horizonte, hybrid.

I work on the backend of an agribusiness loyalty platform.

- Designed and built access control for the new B2B platform. Before, any logged-in user could see and manage the company's user list; now each customer sets permissions per role, and revoking access takes effect immediately.
- A Redis outage would have stalled 185 routes. I capped the wait at 500 ms, with an in-memory fallback, without touching any of the 361 places that use feature flags.
- Adapted 5 services to Brazil's new alphanumeric CNPJ (company ID), so sign-up and first access, imports, campaigns and Pix accept companies in the new format.
- Prevented duplicate bill payments: a new payment is blocked while another one with the same barcode is still processing.

### Kukac, software developer

August 2022 to August 2025. Remote.

Web applications with React, Node.js, NestJS and Fastify, microservices and REST APIs, PostgreSQL, MySQL and MongoDB databases, tests with Jest and Cypress, and CI/CD pipelines with Docker, GitHub Actions and IBM Cloud.

### Kukac, front-end intern

November 2020 to August 2022.

Interfaces with React and Angular, and APIs in Node.js and Express.

## education

**PUC Minas**, Systems Analysis and Development, 2023 to 2025. For my final project, Cultivo do Bem, I led the architecture and development of a PWA for small farmers, built with React, TypeScript and Convex, with push notifications and AI analysis of crop photos. The project caught the attention of Embrapa (Brazil's agricultural research agency).

**Colégio COTEMIG**, web and mobile development, 2018 to 2020.

## outside work

I like getting ideas off the ground: I once built a São Paulo metro status app in a single day. I've also taught programming to kids at Code Club.

## contact

Want to talk backend, architecture or AI in software development? Message me on [LinkedIn](https://www.linkedin.com/in/juan-andrade200/). My code lives on [GitHub](https://github.com/juan-20).
