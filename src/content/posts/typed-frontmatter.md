---
title: "Frontmatter that fails the build"
description: "The post schema, and why a bad date stops the build instead of shipping."
pubDate: 2026-12-05
tags: ["meta", "astro"]
---
Frontmatter is easy to get wrong by hand. A missing title, a date written as `5th Dec`, a tag list that is a string. On many blogs these ship quietly and show up as an empty heading or a post in the wrong place.

Here the schema is code, so the build catches them.

## The schema

It lives in `src/content.config.ts` and uses Zod, which Astro re-exports.

```ts
schema: z.object({
  title: z.string().min(1).max(90),
  description: z.string().min(1).max(200),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
}).strict()
```

## What it rules out

- A post with no `title` or `description`.
- A `pubDate` that does not parse as a date.
- A field the schema does not know. A typo such as `pubdate` is an error, not a silent no-op.
- A title over 90 characters, which would not fit a list row.

## What failure looks like

`npm run build` stops and names the file and the field. Nothing is written to `dist`, so a broken post cannot be deployed by accident.

## Drafts

Set `draft: true` and the post is left out of the index, the feed and the build. Remove the line when it is ready.
