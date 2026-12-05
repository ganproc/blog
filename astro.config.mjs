import { defineConfig } from 'astro/config';

// Project site on GitHub Pages: https://ganproc.github.io/blog/
// If the repo moves to a custom domain, set `site` to it and remove `base`.
export default defineConfig({
  site: 'https://ganproc.github.io',
  base: '/blog',
  trailingSlash: 'always',
  markdown: { shikiConfig: { theme: 'github-light' } },
});
