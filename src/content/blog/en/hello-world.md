---
title: Hello, new world
description: I made a personal site that looks like an old blog. Here's why and how it works.
pubDate: 2026-12-17
tags: [astro, '2000']
translationKey: ola-mundo
---

<!-- PLACEHOLDER: sample first post, revise it in your own voice -->

This is the first post on juanzin.

I wanted a place of my own for projects and writing, and I didn't want it to look like one more portfolio template. I took my cues from the blogs I used to read: a visitor counter, links down the side, Windows 98 windows. Underneath it's a current site that loads fast and works on a phone.

## what's here

One post a week about whatever I'm building or studying, or about anything I find cool. The same topics also go to LinkedIn, sometimes in a shorter form.

Besides the posts there's a list of projects, with the code on GitHub, and a [/now](/en/now/) page I update when something in my routine changes.

## how it's built

Astro builds the pages and Cloudflare serves them. Posts are Markdown files in the repository, so publishing a new one means adding a file and opening a PR.

The few dynamic bits run on a Worker: the visitor counter, stored in a D1 database, and the widget that shows what I'm listening to on Spotify. That widget was going to use Last.fm, but partway through their API started requiring a Pro subscription, so I switched.

If you use an RSS reader, the feed is [right here](/en/rss.xml).
