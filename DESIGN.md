# Design

<!-- impeccable:design-schema 1 -->

The visual system as built on the `night-theme` branch. Recorded after the build, from the code, not from a comp.

## World

A room at night, read by one lamp. Terminal and PS1-era in its restraint: a near-black blue ground, one amber light, monospace everywhere it is read, and pixel type only where it is small and structural. No game furniture, no chrome, no panels.

## Palette

| Token | Value | Use |
| --- | --- | --- |
| `--ground` | `#0a0c11` | page |
| `--ground-2` | `#0d1117` | code block ground |
| `--ground-3` | `#121821` | inline code |
| `--ink` | `#c8ccd4` | body text (11.2:1 on ground) |
| `--ink-strong` | `#e9ecf2` | headings, emphasis |
| `--ink-dim` | `#868f9c` | dates, tags, ledes, footer (5.4:1) |
| `--rule` | `#1c2430` | borders, section rules |
| `--rule-soft` | `#141a23` | row separators, footer rule |
| `--accent` | `#e8a44c` | live things only (8.6:1) |
| `--accent-deep` | `#c98a3c` | list markers, link underlines |
| `--focus` | `#f0b566` | focus ring |

One accent. Nothing else in the palette carries hue.

## Type

- `--font-mono`: IBM Plex Mono 400/500. Body, headings, dates, code. Body 17px / 1.78, headings 500.
- `--font-pixel`: Silkscreen 400. Wordmark, Posts label, article crumb. Never body, never a long heading.
- Scale: masthead `clamp(1.5rem, 2.1vw + 0.9rem, 2.375rem)`, h1 `clamp(1.75rem, 1.2vw + 1.35rem, 2.375rem)`, h2 1.4375rem, h3 1.25rem, body 1.0625rem, small 0.8125rem.
- Measure: 64ch. Article column 46rem. Index content width 60rem.

## Layout

- Rail: sticky, 56px, hairline bottom, wordmark left, nav right, article crumb between them on post pages.
- Index: masthead, feed link, dither band, Posts label with a rule running to the edge, then rows on a 13rem date column.
- Article: meta, title, lede, then the reading column centred at 46rem, hairline above each h2.
- Footer: one line, name left, All posts and Feed right.

## Ground

`body::before` is a 22px dot field masked to fade out below the masthead. `body::after` is two radial glows: amber at the top edge, a deeper fall-off at the bottom. Both fixed, both inert. No stripes, no scanlines.

## Frame

`src/assets/night-frame.svg` is the one object in the room: a low-poly sphere, orthographic, 11 latitude bands by 18 longitudes, 87 visible facets, each corner jittered up to 2.5px to fake PS1 vertex snapping. Fill comes from the ground ramp only, `#0c1017` to `#2d3d4f`, quantised to five values by a light from the upper left, with the terminator dithered one level up or down and a 2px checker grain over every facet. It is inlined into the layout so it inherits the page, fixed at the top right at 0.85 opacity, masked by a radial fade, 14px of drift over 64 seconds, gone under reduced motion. It never sits behind a line of body text: the reading column is 46rem centred and the mask ends before it.

## Motion

One authored moment: `.mast__scan`, a 1px amber line that travels 220px down the masthead once over 900ms. Everything else is a 200ms colour transition on links. `prefers-reduced-motion` disables all of it.

## Rules

1. Amber marks something live or something the reader is doing. It never fills a surface.
2. Pixel type stays at 15px or below.
3. No cards. Structure comes from rules and space.
4. Code sits in the dark: `vesper`, hairline border, no coloured side bar.
5. The reading column never takes the atmosphere. Ground and frame carry it.
