# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal site at [1h12.com](https://1h12.com): side projects on the home page, one page per project, and a print-optimized resume. Astro with static output, TypeScript, Tailwind CSS v4. Bilingual: English at `/`, French at `/fr/`.

## Commands

- `bun install`
- `bun run dev`: dev server on `http://localhost:4321`
- `bun run build`: static site in `dist/`
- `bun run check`: `astro check`, types in `.astro` and `.ts` files
- `bun run lint` / `bun run format`: Biome
- `bun run pdf`: regenerates the two resume PDFs in `public/` (needs Chrome on the machine, `CHROME_PATH` overrides its location)

Bun only. A husky pre-commit hook runs lint-staged with Biome.

TypeScript is pinned to version 6 because `astro check` does not support TypeScript 7 yet.

## Architecture

- `src/content/projects/*.json`: one file per project, validated by the schema in `src/content.config.ts`. The file name is the slug and the URL. `order` sets the position, newest first.
- `src/content/site/*.json`: everything else, in three files. `profile.json` holds the profile, the home intro and the background text; `resume.json` the bio, skills, method and resume entries; `ui.json` the interface copy and page meta.
- `src/data/site.ts`: assembles those three files into `site` and validates them with a Zod schema. It holds no content. A missing or unknown key fails the build, so a new key is added to the schema first.
- `src/i18n.ts`: `Localized` values are `{ en, fr }`. `t()` resolves one value, `resolve()` a whole object, `path(lang, route)` builds a URL.
- `src/views/`: `HomeView`, `ProjectView`, `ResumeView` and `NotFoundView` hold the markup and take a `lang` prop.
- `src/pages/`: thin files only, one per route and per language (`pages/x.astro` and `pages/fr/x.astro`), each rendering a view. `404.astro` builds the not-found page of each language, `sitemap.xml.ts` generates the sitemap.
- `src/layouts/Base.astro`: the single `<head>` (meta, Open Graph, canonical, hreflang, icons), the language redirect and the theme init. Its `noindex` prop replaces the canonical and hreflang links with a robots tag. `Site.astro` adds the topbar and the footer, both hidden in print, and every page uses it, the resume included.
- `src/components/`: `Topbar`, `Footer`, `HeroName` (the home name), `Kinetic` (a text whose letters swing in weight one after another), `Shots` (capture gallery), `ShotViewer` (the zoomed captures, rendered by `Shots` when it gets the `zoom` prop), `ProjectMeta`, `LiveLink`, `Mark`, `TextLink` (the one underlined link), `Label`, `LangSwitch` and `ThemeToggle` (language and theme controls), and `ResumeSection` / `ResumeEntry` for the resume.
- Client-side JavaScript lives in a `<script>` at the end of the component that owns the markup: `ThemeToggle`, `LangSwitch`, `Footer` (email copy), `Topbar` (bar height, scroll-spy menu, logo animation), `Kinetic` (letter waves), `ShotViewer` (capture zoom) and `ResumeView` (email link). There is no shared scripts folder.
- `src/styles/`: `global.css` is the Tailwind entry, imported once by `Base.astro`: design tokens in `@theme`, the dark palette, base rules and a few named utilities. `resume.css` only holds the print page geometry. `fonts.css` declares the two font faces. See Styling below.
- `public/`: served as-is. Holds the Open Graph images, the icons (`favicon.ico` and `apple-touch-icon.png` at the root, `img/favicon.svg`, all taken from the brand kit) and the two resume PDFs.
- `brand/`: the 1h12 brand kit, the reference for every `*.1h12.com` project, which copies what it uses. `BRAND.md` is the spec, written in French. It is not part of the build: nothing in it is served, and it is kept out of the Docker image and of Biome. The site keeps copies of the files it serves; `brand/README.md` lists them, so a change to the kit and to its copies goes in the same commit.

## Styling

Tailwind CSS v4 through `@tailwindcss/vite`. Styles are utility classes in the markup; `src/styles/global.css` is the single source of design tokens.

- **Closed scales.** The `--color-*`, `--font-*`, `--text-*`, `--tracking-*`, `--leading-*` and `--breakpoint-*` namespaces are reset with `initial`, so only the tokens listed in `@theme` exist. There is no default Tailwind palette and no `text-2xl`: a class outside the scale generates nothing.
- **Colours**: `background`, `foreground`, `border`, `muted`, `accent`. The dark values are set under `[data-theme="dark"]`, which the theme script puts on `<body>`. They sit in `@media not print`, so a printed page is always on the light palette whatever the stored theme.
- **Fonts**: `font-sans` is Inter (the default), `font-mono` is Space Grotesk.
- **Type scale**, fixed steps: `text-2xs` 0.72rem, `text-xs` 0.8rem, `text-sm` 0.875rem, `text-doc` 0.95rem and `text-doc-lg` 1.0625rem (resume body copy and headings), `text-base` 1rem, `text-lg` 1.1rem, `text-xl` 1.25rem, `text-4xl` 2.5rem. `xs`, `lg` and `4xl` are remapped from the Tailwind defaults to the values the design uses. Fixed steps set the size only, so text keeps the inherited 1.5 line height.
- **Type scale**, fluid roles, each a `clamp()` that carries its own line height and letter spacing: `text-hero` and `text-hero-wide` (home name), `text-display-lg` (project title), `text-display` (home entry title), `text-display-sm` (next project), `text-tagline`, `text-colophon`, `text-lede` (project pitch), `text-question`, `text-pitch`.
- **Tracking**: `tracking-tight` -0.025em, `tracking-wide` 0.04em, `tracking-wider` 0.08em.
- **Breakpoints**, in px to match the earlier media queries: `sm` 700, `md` 769, `lg` 900, `xl` 1000. Most responsive rules are written desktop first with `max-*:` variants.
- **Spacing**: the default Tailwind scale. Values with no scale are named once in `global.css` instead of being written as arbitrary values: text measures (`max-w-tagline`, `max-w-lede`, `max-w-story`…), `max-w-site`, `max-w-a4`, grid templates (`grid-cols-intro`, `grid-cols-feature`, `grid-cols-skills`, `grid-cols-resume`, `grid-cols-resume-foot`), `auto-cols-phone` / `auto-cols-wide`, `max-h-zoom`, `transition-border`, `scrollbar-none`.
- **Variants**: `dark:` follows `data-theme`, `mouse:` applies only with a hover-capable fine pointer, `is-active:` matches the class the scroll-spy script toggles.
- **Transitions** default to 300ms `ease`. Elements with a border use `transition-border`, so the border fades with the theme without slowing the text colour inherited from `<body>`.
- **Links**: every underlined link is `TextLink`, built with cva, with `variant` `solid` (always underlined, accent on hover), `inline` (a link inside a sentence, in the font of the text around it), `reveal` (topbar menu) or `hairline` (footer). `as="button"` gives a button the same look (the close action of the capture viewer).
- **Script hooks**: the classes `entry` and `is-active` and the attributes `data-wave` and `data-running` are read or toggled by those component scripts (`entry`, set in `HomeView`, is read by the `Topbar` scroll-spy). Keep them when editing the markup.
- **Logo animation**: hovering the topbar logo sets `data-running` on the link (`id="logo"`, class `group/logo`); the two hands of `Mark` then run `animate-hand-hour` (one turn) and `animate-hand-minute` (three turns), both defined in `@theme`, and land back on 1h12. The `Topbar` script removes the attribute on `animationend`, so the run finishes even when the pointer leaves. It only plays with a mouse and without reduced motion. The hands are drawn from the pivot inside a translated group, which is what makes them rotate around it; keep the 1h12 geometry and add no third hand, the mark is too small for one.
- **Letter waves**: every animated text follows the logo's rule, one run that starts from the resting state and comes back to it. `Kinetic` splits a text into letters that play `animate-swing-up` or `animate-swing-down` (`variant`), each with its own delay, while an ancestor with `group/wave` and `data-wave` carries `data-running`. Its script sets that attribute on hover, with a mouse only, and removes it once the letters have finished, so a wave always completes; `data-wave="links"` starts it from the links inside the host instead of the host itself. The letters are `aria-hidden`, so the parent heading or link carries an `aria-label`. On `HeroName` the wave goes around the name clockwise, the first line left to right and the second right to left, slow at both ends, over the same 1.4s as the logo hands. Nothing plays on load: the name only moves on hover. Project titles on the home page and the next project link use the default left-to-right wave.
- **Capture zoom**: on a project page the captures are buttons that open `ShotViewer`, a full-screen `<dialog>`. The image grows from its thumbnail through the View Transitions API, under the transition name `shot`, whose timing is set by `::view-transition-group(shot)` in `global.css`. Without the API or with reduced motion it opens with no animation. On the home page the captures stay a link to the project page.
- **Class detection**: Tailwind only scans `src/components`, `src/layouts`, `src/views` and `src/pages` (`source(none)` plus `@source`). A class written anywhere else is not generated.
- **Resume print**: `resume.css` sets `@page` with zero margin, a 13.5px root font size and the per-page padding cloned on `<body>`. Everything else is `print:` utilities. Sizes in rem therefore shrink in print. These print styles are what `bun run pdf` renders.
- **Resume on screen**: the resume is a page of the site, with the topbar, the footer and the visitor's theme. From `xl` up the identity block (photo, name, PDF link) is a sticky column on the left and the sections sit in a column capped at `max-w-a4`. The email and website line is only printed: on screen the footer and the site itself do that job. Everything that only concerns the screen is written with `not-print:` variants, so the print rendering does not depend on it: after a change to that page, print it and check it still fits on two pages.

## Conventions

- All copy is bilingual: every new string needs `en` and `fr`.
- French typography is automatic: write plain spaces, `t()` and `resolve()` insert non-breaking spaces before `? ! : ; »` and after `«`.
- Adding a project takes one JSON file in `src/content/projects/`, its captures in `src/assets/work/` and an Open Graph image in `public/img/work/`. Pages, menu, resume list and sitemap follow from it.
- Open Graph images are 1200×630 JPEG or PNG files, the size `Base.astro` declares. No WebP: not every link preview reads it. `public/img/og-image.png` serves the home page and the resume.
- The meta description of a project page is its pitch followed by its question. The home and resume descriptions live in `ui.json` and stay under 160 characters.
- Skills are written in natural case in `resume.json` (`TypeScript`, `Next.js`). The resume puts them in capitals with the `uppercase` class, the JSON-LD of the home page uses them as written.
- Captures: `"format": "phone"` expects three 780×1688 screenshots shown side by side; `"format": "wide"` expects 1600×1000 ones shown two per row.
- The email address never appears in plain text in the generated HTML. It is assembled in the browser from `data-*` attributes, in the footer and on the resume. Keep it out of static markup and JSON-LD. The resume PDFs are the one place where it is written out.
- The resume is offered as a downloaded PDF, one file per language, named in `RESUME_PDF` in `src/i18n.ts` and committed in `public/`. `bun run pdf` (`scripts/resume-pdf.ts`) builds the site, prints both resume pages with headless Chrome and writes the files only if each one is exactly two A4 pages. Nicolas runs that command himself: after a change to the resume content, its classes, `resume.css` or a type token it uses, tell him the PDFs are out of date instead of regenerating them.
- A visitor on an English URL is sent to the French one when the browser is in French or a previous choice was stored. `?lang=fr` and `?lang=en` force a language, which keeps old links working.
- Brand rules: the accent `#e3000f` is only for hover and active states, and the mark always sits in its tile. The brand kit lives in `brand/`.

## Deployment

Hosted on a self-hosted Coolify instance, built from the `Dockerfile`: a Bun stage runs `bun run build`, then nginx serves `dist/` on port 80 with `nginx.conf`. Cloudflare Pages is no longer used.

`nginx.conf` sets the cache policy: files under `/_astro/` are fingerprinted and cached as immutable, everything else is revalidated. It also redirects `www.1h12.com` to the bare domain, sends `/index.html` and `/resume.html` (the only two addresses of the former static site) to their new URL with a 301, marks the PDFs `noindex`, and serves `404.html` or `fr/404/index.html` for an unknown address. The redirect from `http` to `https` and the certificates belong to the Coolify proxy, not to this file. Check a change to either file by building and running the image locally.
