// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  // Defaults are for kiduthomas.com. The deploy workflow can override them with SITE_URL and
  // BASE_PATH to serve the site from a sub-folder such as thom22.github.io/kiduthomas-portfolio.
  site: process.env.SITE_URL || 'https://kiduthomas.com',
  base,
  trailingSlash: 'ignore',

  // Old WordPress page URLs -> new pages (GitHub Pages has no server redirects,
  // so Astro writes small pages that forward visitors).
  redirects: Object.fromEntries(
    Object.entries({
      '/about-me': '/about',
      '/blog-2': '/blogs',
      '/blog': '/blogs',
      '/sample-page': '/',
      '/header': '/',
    }).map(([from, to]) => [from, `${base.replace(/\/$/, '')}${to}`]),
  ),

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    sitemap({
      filter: (page) => !/\/(404|about-me|blog-2|blog|sample-page|header)\/?$/.test(page),
    }),
  ],
});
