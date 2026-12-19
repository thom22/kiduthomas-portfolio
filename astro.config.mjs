// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://kiduthomas.com',
  trailingSlash: 'ignore',

  // Old WordPress page URLs -> new pages. (vercel.json also sends real 301s for these,
  // plus query-string and wildcard paths that Astro redirects can't express.)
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
