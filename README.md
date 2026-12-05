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

The repository ships with no posts. Until the first one is added:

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

The visual layer was produced with [Hallmark](https://github.com/Nutlope/hallmark) (`skills/hallmark`, cloned at build time, not vendored here).

- Theme: Solstice, dealt 3 of 3 for the prompt "a quiet personal engineering blog of markdown articles, readable long-form text" (genre editorial). Cream paper, warm brown ink, Yeseva One for headings, Archivo for text, Archivo Narrow for dates, one vermilion accent, square surfaces with hard shadows. Chosen over Formwork (Oswald capitals, too loud for reading) and Riso (two-colour print, too busy).
- Shape from `theme.mjs draw`: Index-First, banner hero, floating pill nav, index-column footer. The job `read` is not one Hallmark knows, so the draw fell back to `listen`.
- `tokens.css` and `base.css` come from `theme.mjs scaffold solstice`. One token, `--font-mono`, was added for code blocks. The first line of `style.css` is the Hallmark stamp.
- Code blocks use Shiki's `github-light` theme so they sit on the cream paper.

### Lint results

`sloplint.mjs src --genre editorial --render --url <preview>` on the built site.

First run, 1 FAIL and 4 REFLEX:

- FAIL 34: no `overflow-x: clip` on `html` and `body`. Fixed with a global style in `Base.astro`.
- REFLEX 26b: no `:active` styling. Added to links and buttons.
- REFLEX 44c: hero ended at 539px of a 900px screen. Hero set to `min-height: 82svh`.
- REFLEX 77: the Posts section was a thin, full-width block. The list now sits in one ruled, hard-shadowed well.
- REFLEX 78: section heads at 25px under an 84px hero head. The Posts head now uses `--text-section`.

Later rounds:

- FAIL 6a: hero height in `vh`. Changed to `svh`.
- FAIL 58: the hero had three text blocks before its actions. The actions wrapper was a `p`, now a `div`.
- REFLEX 44a and 79: hero content off centre, with 160px or more of empty space beneath it. Resolved by tuning hero height and padding, then adding two actions (read the latest post, follow the feed) so the hero is filled by its content and not by copy.

Final state for the index (checked again after the starter posts were removed, empty state): 0 FAIL, 0 REFLEX, 1 WARN. The WARN (77, three sections) targets landing pages and was dismissed: a blog index has a hero, a list and a footer.

Post pages were linted with `--scope app`. The default page scope applies landing page gates, FAIL 58 (about 80 words per screen) and the hero-text rule, which fail on any article because an article is prose. Under `--scope app` the post page is clean: 0 FAIL, 0 REFLEX, 0 WARN. This is a scope choice, not a pass of the landing rules.

Not run: the fresh-context finish review that `SKILL.md` step 7.3 asks for.
