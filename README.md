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

The visual layer is built with [taste-skill](https://github.com/Leonxlnx/taste-skill), cloned at build time and not vendored here. The direction is an engineering notebook: a ruled page under everything, mono for every label, date and code, one hot accent (#e8441a) used for rules and numbers only, and bands that read as ruled pages rather than full-screen marketing stages.

- The skill's system is copied unedited into `public/assets/`: `system.css`, `ui/cards.css`, `motion/motion.css`, `layout/layout.css` and their scripts. Page styling is one `:root` palette block plus page rules in `Base.astro`, `index.astro` and the post page. No kit file was edited.
- Deal: kind `software` (the first round dealt `service`, which is the wrong kind for a blog and comes with no mono face), type pairing Instrument Sans + DM Mono, palette set through `start.mjs brand` (paper #fbfaf6, ink #14130f, accent #e8441a), sharp radius, block buttons.
- Overruled on purpose: the kit makes every section a full screen. A one-post index cannot fill those screens without inventing content, and the direction asks for ruled pages, not stages, so `section.mast` and `section.index` size to their content and the footer is a ruled colophon. The gate's screen rules (`section-height`, `hero-fold`, `neighbour`, `one-section`) fail on that, and that is the overrule, not a defect to fix.
- The moment the deal printed, `pinned-chapters`, needs three steps of content and photographs; the site has neither, so no moment is mounted.

### Checks

- `gate.mjs dist/index.html` (kind `software`): FAIL, 24 findings, mostly the screen model above plus content the site does not have. `moment-none` and `no-visual` are waived in `.taste-skill/waivers.json`. Fixed during the run: the button that carried no label, the accent on small text at 3.5:1 (now #b8340f), and the h2 that sat inside the hero.
- `assets/layout/check.mjs` at 1440, 1024, 820, 768 and 390: no layout finding beyond the same two.
- `perf.mjs`: 0 FAIL, 0 WARN on the previous build (one font family, no images, no WebGL, layout shift 0); not re-run on this one.
- Not run: the fresh-context finish review that `SKILL.md` step 7.3 asks for.
