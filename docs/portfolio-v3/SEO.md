# Search and AI visibility (V3-R-24, 2026-12-27)

Ibrahim asked for work on SEO and AEO, and a Lighthouse test.

## What was wrong

Lighthouse gave the live site 100 for SEO, but every page file had an empty `<body>`: the text appeared only after JavaScript ran. Google runs JavaScript. A Vercel and MERJ study (December 2024) found that the main AI crawlers (OpenAI, Anthropic, Perplexity) do not.

## What changed

1. **Page text in the file.** The build renders all 26 pages with `react-dom/server` (`src/entry-server.tsx`) and `scripts/postbuild.mjs` writes the result into each file. The browser then takes over the same HTML (`hydrateRoot`). No new dependency.
2. **Titles and descriptions.** They name the role, the place and the subject. Headings on the pages did not change.
3. **Structured data per page** (`src/lib/schema.ts`): the website and the person on all pages, ProfilePage on home, Article on case studies, lists on Case Studies and QA Lab, breadcrumbs. Every value is already on the site.
4. **`llms.txt`**, a short map for AI assistants. Google says Search does not use it. It is optional and generated from the site's own content.
5. **Sitemap** lists the Arabic and English version of each page together.
6. The Newman report image went from 129 to 35 KB, at the same dimensions.

## What the code cannot do

- Google Search Console and Bing Webmaster Tools need Ibrahim's own accounts. Ibrahim's Search Console tag is in `index.html`; keep it there, because Google checks it again from time to time.
- Files are cached for 10 minutes only. GitHub Pages sets this.
- Links from other profiles (LinkedIn, GitHub) to the site.
- No change here guarantees a ranking or a mention by an assistant.

Google's guide says that optimizing for its AI features is ordinary SEO: indexable pages and original, first-hand content. Fragmented text, special AI markup and pages for each search phrase were left out on purpose.
