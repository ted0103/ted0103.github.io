---
slug: everlife
title: Everlife
eyebrow: Private photo journal
summary: A photo journal that turns a month of pictures into a short film, with the originals kept in your browser.
year: 2026
role: Design, development and visual storytelling
status: Live
liveUrl: https://ted0103.github.io/everlife/
sourceUrl: https://github.com/ted0103/everlife
sourceVisibility: public
order: 1
highlights:
  - React
  - TypeScript
  - IndexedDB
  - Offline access
media:
  src: /projects/everlife.webp
  alt: Everlife’s opening screen with a moonlit garden and an invitation to begin a story
  width: 1440
  height: 900
---

## A month in a handful of frames

A camera roll gives every image the same weight. A photo of a train window sits next to five nearly identical sunsets and a screenshot of a timetable. I wanted to see what would happen if I treated that collection like footage for a film.

I built Everlife around a monthly chapter. You can [explore a fictional summer in Japan](https://ted0103.github.io/everlife/#memories/july) before adding a single photo of your own.

<figure class="case-capture">
  <img src="/projects/everlife-memories.webp" width="1440" height="900" loading="lazy" alt="Three sample chapters represented by flowers in Kyoto, the sea in Kamakura and a café table in Tokyo" />
  <figcaption>Pick a photograph to open a chapter. The sample collection stays separate from your own library.</figcaption>
</figure>

## Editing with the photographer

The first cut favours photos you’ve captioned, tagged or written about. A small colour sample helps space out visually similar shots. But a blurry photograph can be the one you care about most, so you can mark it as a highlight. You can also keep a photo in the journal and leave it out of the film.

<figure class="case-capture">
  <img src="/projects/everlife-film.webp" width="1440" height="900" loading="lazy" alt="A pocket of sea, the July sample film, with playback controls and a timeline over a beach at sunset" />
  <figcaption>The July film opens on the shore at Kamakura. The timeline lets you jump to a particular moment.</figcaption>
</figure>

## Keeping fact and fiction separate

The journal keeps dates, captions and reflections as you entered them. A separate fictional chronicle uses your activity tags to develop a character over time. Correcting a date changes that character’s history without rewriting what you wrote about the day.

## What stays on the device

I used React and TypeScript for the interface and IndexedDB for original photos and smaller previews. The app works offline after the first load. There’s no account to recover if you clear your browser data, so the backup tool exports the originals and a readable journal together. You can restore that archive in another browser.
