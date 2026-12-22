// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://kiduthomas.com',
  trailingSlash: 'ignore',

  // Old WordPress page URLs -> new pages (GitHub Pages has no server redirects,
  // so Astro writes small pages that forward visitors).
  redirects: {
    '/about-me': '/about',
    '/blog-2': '/blogs',
    '/blog': '/blogs',
    '/sample-page': '/',
    '/header': '/',
  },

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    sitemap({
      filter: (page) => !/\/(404|about-me|blog-2|blog|sample-page|header)\/?$/.test(page),
    }),
  ],
});
