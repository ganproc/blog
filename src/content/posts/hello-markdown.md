---
title: "Hello, Markdown"
description: "How this blog is built, and what a post is."
pubDate: 2026-12-05
tags: ["meta"]
---
This blog is a folder of Markdown files. There is no database and no editor to log into. A post is a file, and publishing is a commit.

## How a post is made

Each file in `src/content/posts` becomes one page. The file name is the address, so `hello-markdown.md` is served at `/posts/hello-markdown/`.

The block at the top of the file, between the two `---` lines, is the frontmatter. It holds the title, the description, the date and optional tags. Everything under it is the article.

## What you can write

Standard Markdown works as expected: headings, lists, links, quotes, tables and fenced code.

```ts
export function greet(name: string): string {
  return `Hello, ${name}`;
}
```

> A post that builds is a post that ships.

## Where it goes

The site is plain static files. It builds with Astro and is served by GitHub Pages. The next post covers how the frontmatter is checked.
