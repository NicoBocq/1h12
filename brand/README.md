# Kit de marque 1h12

Kit de marque de [1h12.com](https://1h12.com) pour les projets de l'écosystème
`*.1h12.com` — logo, favicons, icônes PWA, tokens, fonte du wordmark, composant
React et badge footer.

Il vit dans le dépôt du site (`NicoBocq/1h12`, dossier `brand/`), en dehors du
build : rien de ce dossier n'est servi par 1h12.com.

## Utilisation dans un projet

Ne pas vendorer le kit — copier uniquement ce que le projet utilise :

1. `react/Logo1h12.tsx` → composants du projet (convention locale, ex.
   `src/components/logo-1h12.tsx`) ; le fichier porte la géométrie de
   référence, ne pas la redessiner.
2. Le badge footer (`badge/badge.html` adapté aux composants du projet),
   lien retour vers https://1h12.com.
3. Les assets `logo/` nécessaires au projet (favicon, apple-touch-icon…)
   dans `public/`, seulement si le projet utilise l'identité 1h12 comme
   identité propre — les apps avec leur propre DA gardent leurs icônes.
4. Une courte section « Marque 1h12 » dans le `CLAUDE.md` du projet
   pointant vers ce dossier (`brand/` du dépôt `NicoBocq/1h12`, `BRAND.md`) avec les
   règles clés : jamais les aiguilles sans la tuile, wordmark « 1h12 »
   minuscules.

Ensuite « intègre la marque 1h12 » suffit comme instruction à Claude Code.
Le détail est dans [`BRAND.md`](./BRAND.md).

## Copies dans le site

Le site sert quelques fichiers du kit à des adresses fixes, il en garde donc une
copie. Une modification ici se reporte sur ces copies dans le même commit :

| Fichier du kit | Copie dans le site |
|---|---|
| `logo/favicon.svg` | `public/img/favicon.svg` |
| `logo/apple-touch-icon.png` | `public/apple-touch-icon.png` |
| `logo/logo-512.png` | `public/favicon.ico` (16, 32 et 48 px) |
| `fonts/*.woff2` | `src/fonts/space-grotesk-*.woff2` |
| `--brand-accent` de `tokens.css` | `--color-accent` de `src/styles/global.css` |

## Régénérer les PNG

Les PNG sont rendus depuis la géométrie exacte décrite dans `BRAND.md`
(canvas navigateur ; le renderer SVG interne d'ImageMagick ignore les
`<line>`, ne pas l'utiliser).
