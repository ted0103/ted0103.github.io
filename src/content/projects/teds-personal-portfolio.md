---
slug: teds-personal-portfolio
title: Ted's Personal Portfolio
eyebrow: Personal website
summary: My corner of the web, built with Astro, hand-drawn graphics and a little computer with a mind of its own.
year: 2026
role: Design, content, and development
status: Current
liveUrl: https://ted0103.github.io/
sourceVisibility: public
order: 3
highlights:
  - Multi-page Astro architecture
  - Curated GitHub metadata
  - Interactive illustration
  - Static, resilient deployment
media:
  src: /projects/portfolio.webp
  alt: The Just_Ted homepage with a smiling desktop computer and selected projects
  width: 1440
  height: 900
---

## Making room for the work

The old homepage made visitors wait for a greeting, then scroll past my bio to get to the projects. I moved the projects up, gave each one an illustrated cover and put a direct link to them beside my introduction.

## Two ways to browse

I like looking through a grid of covers. When I already know a project’s name, I’d rather scan a list. The switch above the projects offers both views and remembers the choice across pages in the same tab.

## A little character

The smiling computer is an inline SVG. Its eyes follow the pointer and a tap changes its expression. With reduced motion enabled, the face still responds, but the computer stays put.

## Under the hood

Astro builds the pages from Markdown and a shared project list. The navigation, case studies and email link work without JavaScript. The smaller interactions load on top of that, including the view switch and a button to copy my address.
