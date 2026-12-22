# sarbuland-khan

My personal portfolio, built with [Astro](https://astro.build) and deployed on Vercel. The hero has a bat made with three.js: drag it (or focus it and use the arrow keys) to turn it.

## Run locally

Needs Node 24 (see `.nvmrc`).

```bash
nvm use
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Structure

```
src/
  data/site.ts              # name, links and all home page text except projects
  content/projects/*.md     # one file per project
  content.config.ts         # the frontmatter each project file must follow
  components/               # one file per home page section, plus Nav and Footer
  scripts/scroll.ts         # scroll animations, opted into with data attributes
  assets/                   # photos and project covers, resized at build time
  layouts/Base.astro        # <head>, fonts, nav, footer
  pages/index.astro         # home page
  pages/projects/[id].astro # case study page for every live project
public/                     # files served as they are (favicon, CV)
```

## Add a project

Create `src/content/projects/my-project.md`:

```md
---
title: My Project
category: Personal project
summary: One or two sentences for the card.
tech: [TypeScript, React]
order: 6              # lower shows first
status: live          # live | in-progress | planned
repo: https://github.com/sarbulandd/my-project
demo: https://my-project.vercel.app
cover: ../../assets/my-project.png
---

## What I built
## Why
## Result
```

Live projects get a card and a page at `/projects/my-project`. In-progress and planned ones are listed under "On the workbench". The build fails if the frontmatter is wrong.
