# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two readers, both real:

- A working software engineer who arrives from a search or a link with a specific problem in front of them, usually at the end of the day, and reads on a laptop or a phone in a dim room. They want the argument, the code, and the caveat, in that order.
- The author himself, who opens the site to check how his own notes look and to reread them later.

## Product Purpose

A personal blog of technical notes on software engineering, from the database to the interface. It publishes long-form articles written by one person. Success is a reader who finishes an article and comes back for the next one, so the reading experience matters more than any other surface on the site.

## Positioning

One engineer's notes, written to be reread. Not a publication, not a newsletter funnel, not a course: there is no signup, no product to sell, no author brand to grow beyond the notes themselves.

## Operating Context

- Read at night, often in a dim room, on a laptop or a phone.
- Articles are technical prose with code samples, tables, ordered procedures, and occasional inline code. Code is read as carefully as the prose.
- Readers arrive from search or a direct link and land on the article, not the index.
- The site is opened deliberately, not stumbled into, and the author wants it to be a place worth opening.

## Capabilities and Constraints

- Static Astro site built to `dist/`, served from GitHub Pages under the `/blog` base path.
- Content is Markdown in `src/content/posts/`, validated by a strict schema (title, description, pubDate, optional updatedDate, tags, draft). A missing field fails the build.
- RSS feed at `/rss.xml`, generated from the same collection.
- No comments, no analytics, no tracking, no accounts, no JavaScript beyond what Astro ships for the pages.
- No images on hand and none in any post. No author photo, no logo beyond a small favicon.
- The index shows the empty-state line "The first post is on its way." when the collection is empty, and that line stays.
- Deploy is manual and stays manual. Nothing may run on push.
- Only one real post exists: `idempotency-keys.md`, a sample technical note.

## Brand Commitments

- The name is `ganproc`.
- The site description is fixed and is the line the site says about itself: "Technical notes on software engineering, from the database to the interface."
- Plain, specific, unhurried voice. No slogans, no marketing claims, no invented facts about the author, readers, or the work.
- A feed link labelled "Follow the feed" stays available on the index.
- The footer carries no "Source" link.

## Evidence on Hand

- `src/content/posts/idempotency-keys.md`: a complete technical article with prose, an HTTP block, SQL, an ordered procedure, and a caveat section. This is the real material every design decision must hold up against.

Absences future work must not fabricate: readership numbers, testimonials, press, employer, credentials, a photo, a logo, a newsletter, a product.

## Product Principles

1. The writing is the product. Every visual decision is judged by whether it makes an article easier to read and more pleasant to stay in.
2. Nothing invented. If a fact, an image, or a metric does not exist, the page does without it.
3. Quiet over loud. The site should feel like a room at night: dark, still, lit only where the reader is looking.
