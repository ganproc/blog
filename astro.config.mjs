import { defineConfig } from 'astro/config';

// Project site on GitHub Pages: https://ganproc.github.io/blog/
// SITE_BASE is only for local checks (SITE_BASE=/ npm run build); production keeps /blog.
// If the repo moves to a custom domain, set `site` to it and remove `base`.
export default defineConfig({
  site: 'https://ganproc.github.io',
  base: process.env.SITE_BASE ?? '/blog',
  trailingSlash: 'always',
  markdown: { shikiConfig: { theme: 'github-light' } },
});
