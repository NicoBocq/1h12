# Nicolas Bocquet - 1h12.com

Personal site: side projects and resume. [https://1h12.com](https://1h12.com)

## Stack

- **Astro** with static output, **TypeScript**, **Tailwind CSS v4**
- Projects as a typed content collection, the rest of the copy as typed site data
- English at `/`, French at `/fr/`
- **Bun**, **Biome**, husky and lint-staged

## Commands

```bash
bun install
bun run dev
bun run build
bun run check
bun run lint
```

`bun run build` writes the static site to `dist/`.

## Deployment

The `Dockerfile` builds the site with Bun and serves `dist/` with nginx on port 80, using `nginx.conf` for the cache policy. It is deployed on a self-hosted Coolify instance.

## Structure

- `src/content/projects/`: one JSON file per project, validated by `src/content.config.ts`
- `src/data/site.ts`: profile, resume and interface copy, in both languages
- `src/views/`: home, project and resume pages, shared by both languages
- `src/pages/`: one thin file per route and per language
- `src/components/`, `src/layouts/`: shared markup and page shell
- `src/styles/`: Tailwind entry with the design tokens, resume print rules, fonts
- `public/`: files served as-is (icons, Open Graph images, resume PDFs)
- `brand/`: the 1h12 brand kit shared with the other `*.1h12.com` projects, not part of the build

## License

MIT © Nicolas Bocquet
