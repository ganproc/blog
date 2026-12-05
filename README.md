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

`SITE_BASE` overrides the `/blog` base `astro.config.mjs` sets. It exists for the local layout and gate checks, which serve the built site from its own root: `SITE_BASE=/ npm run build`. Deploy uses the default.

## Layout

```
src/content.config.ts      collection and schema
src/content/posts/         the posts
src/pages/index.astro      index
src/pages/posts/[...slug]  post page
src/pages/rss.xml.ts       feed
src/layouts/Base.astro     document shell, nav, footer
public/assets/             the taste-skill kit, copied unedited
.taste-skill/              the skill's gate record and waivers
src/lib.ts                 post query, base-path helper, date format
```

## Empty state

The repository ships with no posts. Until the first one is added:

- The index shows the hero with a single action, "Follow the feed", and under the Posts heading one statement set at display size, "The first post is on its way.". There is no list panel and no link to a post.
- The "Read the latest post" action appears with the first post and links to the newest one.
- `/rss.xml` is valid and has no items.
- `src/content/posts/.gitkeep` keeps the folder in git. The build prints one warning, `No files found matching "**/*.md"`, which goes away with the first post.

This branch adds one sample post, `src/content/posts/idempotency-keys.md`, so the list and the post page can be reviewed with real prose. Delete that file before merging and the empty state above returns.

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

The visual layer was produced with [taste-skill](https://github.com/Leonxlnx/taste-skill), cloned at build time and not vendored here. It replaces the Hallmark build the site shipped with; that record stays in the earlier revision of this file.

- The skill's system is copied unedited into `public/assets/`: `system.css`, `ui/cards.css`, `motion/motion.css`, `layout/layout.css` and their scripts. Page styling is one `:root` palette block plus a few page rules in `Base.astro`, `index.astro` and the post page. No kit file was edited.
- Deal (`start.mjs`): kind `service`, hero `statement`, palette "Sheet and biro" (white ground, near-black ink, one link blue), type Host Grotesk, soft radius, tonal buttons, arc mark; lists nav-split, footer-columns, close-type, rhythm space. The nav was re-dealt from `nav--split` to the plain bar: a split bar centres the name and puts the actions on the right third, and this site has two destinations and no action, which leaves the right third empty and the bar short of the container's right line.
- The moment the deal printed, `pinned-chapters`, needs three steps of content and photographs. The site has neither, so no moment is mounted.
- The index is a statement hero (the description as the h1), a Posts section holding a ruled list of rows (title, date, one-line description) or the empty-state line, and a closing section with the feed action. Post pages are a dated head, a lead, and prose at a 44rem measure.

### Checks

- `gate.mjs dist/index.html`: **GATE: OPEN 3** after three rounds. Fixed during the run: nav and footer boxes off the container lines (`container-edges`), post rows not on one height and 24px short of the right line (`row-lines`), the footer's right column off the split line (`split-pair`).
- Four findings are waived in `.taste-skill/waivers.json`: `copy-fact` and `hero-lines` (the h1 is the site's fixed one-line description, 77 characters, and carries no number, price, date or place to show), `moment-none` and `no-visual` (there are no photographs, product UI or icons to mount).
- Three findings stay open, and they are one fact: `empty-area`, `section-air` and `sparse` on `#posts`. An index with one post fills about a fifth of a screen, and the section cannot be filled without inventing content.
- `assets/layout/check.mjs` at 1440, 1024, 820, 768 and 390: no layout finding beyond the same `sparse` and the waived `hero-lines`. The hero holds one screen at every width, its h1 at 3 lines at 1440 and 4 at 390.
- `perf.mjs`: 0 FAIL, 0 WARN. 108.6 KiB at 390px over 11 requests, one font family (Host Grotesk, 19.8 KiB), no images, no WebGL, FCP and LCP 100ms on a CPU-rendered run, layout shift 0.
- Not run: the fresh-context finish review that `SKILL.md` step 7.3 asks for.
