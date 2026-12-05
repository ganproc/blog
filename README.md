# blog

A Markdown blog built with Astro and published to GitHub Pages. Posts are `.md` files in the repository.

Site title: `ganproc`. Description: "Technical notes on software engineering, from the database to the interface." Both are constants in `src/lib.ts` and feed the header, the meta description, the hero line and the RSS feed.

## Specification

| Concern | Choice |
| --- | --- |
| Framework | Astro 7, static output, TypeScript strict, no client JavaScript |
| Content | Astro content collection `posts`, glob loader over `src/content/posts/**/*.md` |
| Validation | Zod schema in `src/content.config.ts`, checked on every build |
| Pages | Index listing, one page per post, RSS feed at `/rss.xml` |
| Hosting | GitHub Pages, project site at `https://ganproc.github.io/blog/` |
| Deploy | `.github/workflows/deploy.yml`, manual trigger only |
| Runtime | Node `>=22.23.4` |

## Adding a post

Create `src/content/posts/<slug>.md` with the frontmatter below, commit it, and run the deploy workflow. The file name is the URL: `my-post.md` is served at `/posts/my-post/`.

```md
---
title: "Post title"
description: "One sentence shown in the index, the feed and link previews."
pubDate: 2026-12-05
tags: ["meta"]
---
Body in Markdown.
```

### Frontmatter schema

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `title` | string, 1 to 90 characters | yes | |
| `description` | string, 1 to 200 characters | yes | |
| `pubDate` | date | yes | ISO form such as `2026-12-05` |
| `updatedDate` | date | no | Shown beside the publish date |
| `tags` | string array | no | Defaults to `[]` |
| `draft` | boolean | no | `true` hides the post from the index, the feed and the build. Defaults to `false` |

The schema is strict. A missing required field, an unparseable date, or an unknown key fails `npm run build`, names the file and the field, and writes nothing to `dist`. This was checked with a post whose `pubDate` was not a date: the build exited non-zero with `InvalidContentEntryDataError`.

## Develop

```sh
npm install
npm run dev        # http://localhost:4321/blog/
npm run build      # astro check, then astro build into dist/
npm run preview    # serve dist/
```

## Layout

```
src/content.config.ts      collection and schema
src/content/posts/         the posts
src/pages/index.astro      index
src/pages/posts/[...slug]  post page
src/pages/rss.xml.ts       feed
src/layouts/Base.astro     document shell, nav, footer
src/styles/                tokens.css, base.css, style.css
src/lib.ts                 post query, base-path helper, date format
```

## Empty state

This branch ships one sample post, `src/content/posts/idempotency-keys.md`, so the post page has real content to design against. The empty state below is the state of `main`, and the code path is still there and still correct.

- The index shows the hero with a single action, "Follow the feed", and under the Posts heading one statement set at display size, "The first post is on its way.". There is no list panel and no link to a post.
- The "Read the latest post" action appears with the first post and links to the newest one.
- `/rss.xml` is valid and has no items.
- `src/content/posts/.gitkeep` keeps the folder in git. The build prints one warning, `No files found matching "**/*.md"`, which goes away with the first post.

## Deployment

The workflow runs on `workflow_dispatch` only. Pushing to `main` does not build or deploy anything.

One-time setup: Settings, Pages, Source: GitHub Actions. Then Actions, Deploy to GitHub Pages, Run workflow.

### Switching to deploy on push

In `.github/workflows/deploy.yml`, extend the trigger:

```yaml
on:
  workflow_dispatch:
  push:
    branches: [main]
```

### Custom domain

Set `site` to the domain in `astro.config.mjs`, remove `base`, and add the domain under Settings, Pages.

## Design

The visual layer on this branch was produced with [Impeccable](https://github.com/pbakaus/impeccable) 4.13.1 (cloned at build time, not vendored here). It replaces the Hallmark/Solstice theme on `main`.

Direction, from the brief: a calm night room for reading, monospace and pixel-inspired, PS1-era restraint without game furniture. Minimal, uncluttered, the articles first.

- **Palette** (`src/styles/tokens.css`): ground `#0a0c11`, raised `#0d1117`, body ink `#c8ccd4`, headings `#e9ecf2`, dim metadata `#868f9c`, one amber accent `#e8a44c` used only for live things: the feed link, link hovers, list markers, the scan line. No second hue.
- **Type**: IBM Plex Mono for every line that gets read, including headings. Silkscreen, a pixel face, only where it is small and structural: the wordmark, the Posts label, the article crumb in the rail. Body is 17px at 1.78, measure 64ch, article column 46rem.
- **Ground**: a fixed dot field plus two radial glows, amber at the top and a deeper fall-off at the bottom. Inert, no layout cost. The first build also carried a scanline overlay; the detector flagged repeating-gradient stripes, so it went and the vignette does that work now.
- **One authored moment**: a 900ms line scan across the masthead on load. `prefers-reduced-motion` turns it off, along with every other transition.
- **Frame**: `src/assets/night-frame.svg`, a low-poly sphere built in the palette's own ramp, inlined through the layout and fixed behind the page at the top right. 87 flat polygons, each corner jittered by up to 2.5px so the edges wobble the way a PS1 vertex snapped, five values from `#0c1017` to `#2d3d4f`, a 2px checker grain over every facet, and a dithered band where the light turns. It sits at 0.85 opacity behind a radial mask that fades it out before it reaches the reading column, drifts 14px over 64 seconds, and stops entirely under reduced motion. Nothing in it is a picture of anything.
- **Wayfinding**: the rail carries the article title in pixel type on post pages, truncated with the full title in `title`. It is hidden under 720px, where the page has no room for it.
- **Code**: Shiki `vesper`, changed from `github-light` in `astro.config.mjs` so code sits in the dark instead of on a white card. Inline code and blocks sit on `--ground-2`/`--ground-3` with a full hairline border, no side bar.
- **Index**: masthead (the description as the h1), the feed link, a 4px dither band, then the Posts heading and the rows: date, title, description, one hairline between rows, no cards.
- **Post page**: meta line, title, lede, then the reading column with hairline rules above each h2.

`PRODUCT.md` and `DESIGN.md` at the root are the skill's context files, written for this project: product truth and the visual system as built.

### Checks

`impeccable context` and `concept-seed` ran from the project folder; `detect` ran against the built site served at `/blog/`.

Detector, first build: 2 findings on the index and 2 on the post.

- `blinking-cursor` (warning): the fake caret after the feed link. Removed. A blinking cursor that simulates typing where no input exists is the tell it names.
- `repeating-stripes-gradient` (advisory): the scanline overlay on `body`. Replaced with the two radial glows.
- `straggler` (advisory): a list item in the sample post ended on one word. Fixed with `text-wrap: pretty` on lists rather than by editing the post.

Final: 0 findings on the index and on the post at 1440x900 and at 390x844, and 0 on `src/`.

On the frame itself `detect` returns nothing, and that is the honest answer rather than a pass: the asset is flat polygons with no text, no control and no contrast pair of its own, so the rules have nothing to measure. What matters is the text over it, and that is what the page scans measure, at 0 findings in both viewports.

Not run: `live` mode (needs a polling agent session), the decision page (`serve-question`, no one to answer it here), and the fresh-context reviewer the critique playbook delegates to. The critique was run in the same context that built the page, which is a weaker check than the skill intends.
