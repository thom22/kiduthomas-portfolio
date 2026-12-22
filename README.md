# kiduthomas.com

Personal portfolio of Thomas Kidu, built with [Astro](https://astro.build) and Tailwind CSS. It is a fully static site: every page is built to plain HTML at deploy time.

## Run it locally

You need Node.js 22.12 or newer.

```bash
npm install        # once
npm run dev        # dev server at http://localhost:4321 (draft blog posts are visible here)
npm run build      # production build into dist/
npm run preview    # serve the production build locally
npx astro check    # type-check
```

## Where the content lives

All content is in data files. You shouldn't need to touch any component to update the site.

| What | File |
| --- | --- |
| Name, bio, stats, contact links, education, skills, awards, resume link | `src/data/profile.json` |
| Experience timeline | `src/data/experience.json` |
| Projects (Works page and detail pages) | `src/data/projects.json` |
| Publications | `src/data/publications.json` |
| "Where I've used each skill" map on About | `src/data/skillmap.json` |
| Local blog posts | `src/content/blog/*.md` |
| Project images | `src/assets/projects/` |
| Experience images | `src/assets/experience/` |
| Profile photo | `src/assets/profile/main.jpg` |

Images in `src/assets` are converted to WebP, resized and lazy-loaded automatically.

## Add a project

1. Put the image in `src/assets/projects/`, e.g. `my-project.png`. Diagrams look best as wide PNGs on a white background; photos (`.jpg`) fill the card.
2. Add an entry to `src/data/projects.json`. Copy an existing one and change it:

```json
{
  "slug": "my-project",                 // URL: /works/my-project
  "title": "Full project title",
  "shortTitle": "Short title for cards",
  "org": "Where you did it",
  "period": "2026",
  "summary": "One sentence shown on the card.",
  "highlight": "Key result shown in bold on the card",
  "categories": ["Healthcare AI"],      // any of: Healthcare AI, Computer Vision, LLM / Agents, Industry ML, Research
  "tags": ["PyTorch", "RAG"],
  "cover": "my-project.png",            // or null for a text-only cover
  "gallery": [],                        // extra images shown on the detail page
  "featured": null,                     // a number (1, 2, 3…) to show it on the home page in that order
  "confidential": false,                // true shows "Proprietary: code not public"
  "problem": "…",
  "approach": ["…", "…"],
  "stack": ["Python", "…"],
  "results": ["…"],
  "links": [{ "label": "GitHub", "url": "https://github.com/thom22/…" }]
}
```

3. Optionally add the slug to `src/data/skillmap.json` so it lights up in the About-page skill map.

## Add a blog post

Posts you publish on **Medium** (`medium.com/@thomaskidu`) appear on the Blogs page automatically. The site reads the RSS feed at build time, so they show up on the next deploy.

For a post hosted on this site:

1. Copy `src/content/blog/post-template.md` to a new file, e.g. `my-post.md`. The URL will be `/blogs/my-post`.
2. Edit the `title`, `description`, `date` and `tags` at the top.
3. Set `draft: false`. Drafts only appear in `npm run dev`.

If the Medium feed can't be reached during a build, the Blogs page falls back to the local posts.

## Add your resume

Put the PDF at `public/resume.pdf`, then set `"resumeUrl": "/resume.pdf"` in `src/data/profile.json`. The "Resume coming soon" placeholder turns into a download button.

## Deploys

The site is hosted on **GitHub Pages**, built by GitHub Actions ([.github/workflows/deploy.yml](.github/workflows/deploy.yml)):

- **Push to `main` = live.** Each push to `main` builds the site and publishes it to kiduthomas.com in a couple of minutes. Watch progress in the repo's **Actions** tab.
- If a build fails, the live site stays on the last good version.
- `public/CNAME` tells GitHub Pages the custom domain. Don't delete it.
- Old WordPress page URLs (`/about-me`, `/blog-2`, ...) forward to the new pages via `redirects` in `astro.config.mjs`.

Medium posts are fetched at build time. The workflow also rebuilds every Monday, so new posts appear within a week. To pick one up right away, open **Actions → Deploy to GitHub Pages → Run workflow**.

## Project structure

```
src/
  assets/       images (optimized at build time)
  components/   Nav, Footer, ProjectCard, ProjectCover, Timeline, ContactSection, SocialLinks
  content/blog/ local Markdown posts
  data/         all site content (JSON)
  layouts/      Base.astro (SEO meta, Open Graph, theme, fade-ins)
  lib/          data helpers, image lookup, Medium RSS loader
  pages/        /, /about, /works, /works/[slug], /blogs, /blogs/[slug], 404
public/         favicon, robots.txt, files served as-is
.github/workflows/deploy.yml   build + publish to GitHub Pages
```
