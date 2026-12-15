---
slug: celestial-archive
title: Celestial Archive
eyebrow: Bilingual tarot app
summary: A deck of 78 tarot cards for private reflection, with readings in English and Chinese.
year: 2026
role: Product, development, and visual direction
status: Live
liveUrl: https://ted0103.github.io/celestial-archive/
sourceUrl: https://github.com/ted0103/celestial-archive
sourceVisibility: public
order: 2
highlights:
  - Complete 78-card system
  - Bilingual experience
  - Local-first privacy
  - Web, Android, and offline access
media:
  src: /projects/celestial-home.webp
  alt: The bilingual Celestial Archive opening screen with a gold moon and a paper bird
  width: 1440
  height: 900
---

## The Problem

Reflection tools can feel noisy, generic, or careless with personal data. Celestial Archive approaches the experience as a private ritual: calm enough to invite thought, clear enough to use without instruction, and local-first by default.

## The Intention

I wanted the interface to slow the moment down without making the system difficult to understand. The visual atmosphere creates a threshold; straightforward controls, bilingual copy, and explicit privacy language keep people oriented once they enter.

## Design Decisions

The experience begins with a short opening sequence, then moves into clear rooms for choosing a reading, viewing cards, and keeping personal notes. English and Chinese are treated as one interface rather than separate versions. Motion and sound add atmosphere, but the core reading flow remains available when those enhancements are reduced.

<figure class="case-capture">
  <img src="/projects/celestial-gateway-screen-2026.webp" width="1280" height="720" loading="lazy" alt="Celestial Archive gateway with English and Chinese headings and four destinations: Ritual, Arcana, Reading Chamber, and Grimoire" />
  <figcaption>01 / The bilingual gateway shows the four rooms before a visitor begins a reading.</figcaption>
</figure>

<figure class="case-capture">
  <img src="/projects/celestial-ritual-screen-2026.webp" width="1280" height="720" loading="lazy" alt="Reading entry with an optional question field, bilingual guidance, and manual or gesture controls" />
  <figcaption>02 / The reading entry makes the question optional and explains that nothing is saved without an explicit choice.</figcaption>
</figure>

## The Technical System

The project combines a complete 78-card system with bilingual interaction, responsive layouts, optional gesture input, and an offline package. The core readings work offline. The optional AI reflection asks for permission before sending selected context and drawn cards. The written question stays on the device.

The web release is static and installable. The Android package uses a Trusted Web Activity, while the offline package preserves a direct browser route for people who prefer not to install anything.

<figure class="case-capture">
  <img src="/projects/celestial-settings-screen-2026.webp" width="1280" height="720" loading="lazy" alt="Settings showing optional hand motion, offline preparation, and a note that questions remain private unless saved or exported" />
  <figcaption>03 / Settings expose optional controls, offline preparation, and the boundary for saving or exporting a question.</figcaption>
</figure>

## The Challenge

The hand ritual asks people to control the cards with gestures. If the camera is unavailable, or someone simply prefers to tap, they can still shuffle, draw and read the same cards.

## What I Learned

Atmosphere only works when the system underneath it stays understandable. The strongest design decisions were the ones that supported trust: explicit privacy, accessible controls, and a graceful core experience that does not depend on experimental features.

## Next Iteration

The next pass will deepen the card artwork and reading rhythm while preserving the same local-first foundation.
