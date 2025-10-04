*About the project:*
- This is a professional blog website by an Indian Corporate Lawyer, Jahnvi Bijlani.
- The Website has 3 routes - Home, Blog and Article.
- Home (path = /) contains information about Jahnvi Bijlani, her corporate law career, and links to her social media profiles.
- Blog (path = /blog) contains a list of articles written by Jahnvi Bijlani.
- Article (path = /blog/:slug) contains the full content of a specific article selected from the Blog page. The slug contains the name of the article for SEO purposes.
- The articles are written in markdown and stored in the `src/content` folder.
- Color theme of the website: #F5F5F0, #E6D8C3, #C2A68C, #5D866C 

*Technologies used:*
- AstroJS v5.14, TailwindCSS v4.0, Typescript.

*Non-functional requirements:*
- The website should be responsive and work well on both desktop and mobile devices.
- The website should be optimized for SEO.
- The website should have a clean and professional design.
- Generation of sitemap.xml is automated.
- Addition, deletion and updation of the articles should be through markdown or JSON files only.

---

## For AI coding agents (concise, actionable)

- Purpose: maintain a minimal, SEO-friendly Astro blog for an Indian corporate lawyer. Keep the design restrained and professional.
- Key folders:
	- `src/pages` — route files. `index.astro` is the homepage. `src/pages/blog` contains blog routes.
	- `src/layouts/Layout.astro` — site wrapper (head tags, nav, footer). Use Tailwind utility classes.
	- `src/content` — markdown articles. Each article is a single `.md` file with frontmatter (title, date, description, slug).
	- `src/styles/global.css` — imports Tailwind; site colors are inlined in components.

- Build & dev commands (verified from `package.json`):

```powershell
npm run dev      # local dev server (Astro)
npm run build    # produce static site output
npm run preview  # preview built site
```

- Patterns to follow when editing or adding content:
	- Add posts as markdown in `src/content/`. Example file: `src/content/epf-withdrawal.md` (frontmatter keys: title, date, description, slug).
	- Blog list & article pages load markdown with `import.meta.glob` and match `slug` in the URL (see `src/pages/blog/[slug].astro`).
	- Keep UI small: use the global `Layout.astro` slot; avoid adding client-side JS unless necessary.

- SEO and metadata:
	- Title and description are added via frontmatter and set in page head. Keep `slug` URL-friendly (kebab-case).
	- The site already includes a favicon at `/favicon.svg`.

- Styling and design rules:
	- Use Tailwind utilities exclusively — `global.css` already imports Tailwind.
	- Use the project's color palette: `#F5F5F0` (bg), `#E6D8C3`, `#C2A68C`, `#5D866C` for accents.
	- Keep responsive layout: max-width container, readable line-length, and accessible contrast.

- Examples (do this exactly):
	- Add an article file `src/content/epf-withdrawal.md` with frontmatter `slug: epf-withdrawal` and link from blog index.
	- Homepage should use `Layout.astro` and include a short CV summary, contact email `jahnvibijlani123@gmail.com` and LinkedIn `http://www.linkedin.com/in/jahnvibijlani`.

- When making changes, run `npm run dev` locally and check these quick quality gates:
	1. Dev server starts without errors.
	2. Homepage (`/`) renders and includes the author name.
	3. Blog index (`/blog`) lists new articles.
	4. Article page (`/blog/<slug>`) renders Markdown content and meta description.

If anything is unclear (missing frontmatter keys or desired copy from the CV), ask for the exact phrasing before changing published content.

---

Last updated: 2025-10-04
