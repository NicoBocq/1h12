# BRAND.md — marque 1h12

Spec d'intégration de la marque 1h12 (portfolio de Nicolas Bocquet, [1h12.com](https://1h12.com))
dans un projet de l'écosystème `*.1h12.com`. Ce fichier est destiné à être lu
par un agent (Claude Code) autant que par un humain : référence-le depuis le
`CLAUDE.md` du projet, et « intègre la marque 1h12 » devient une instruction
suffisante.

## Le mark — géométrie exacte

Pictogramme « aiguilles d'horloge figées à 1 h 12 » dans une tuile arrondie.
ViewBox `0 0 100 100` :

- Tuile : `rect` 100×100, `rx="22"`
- Aiguille des heures : ligne de (50,53) à (61.8,36.8), `stroke-width="10"`, `stroke-linecap="round"` (angle 36° = 1 h + 12 min)
- Aiguille des minutes : ligne de (50,53) à (78.5,43.7), même trait (angle 72° = 12 min)
- Axe : cercle centre (50,53), `r="6"`

Ne jamais redessiner le mark à la main : partir des fichiers de `logo/`.

## Règles d'usage (non négociables)

1. **Toujours la tuile.** Le mark ne s'utilise jamais « nu » (aiguilles seules
   sans tuile) — à petite taille il se lit comme une tache.
2. **Accent `#e3000f` (rouge trotteuse)** : réservé aux états hover/actif
   (soulignés, graduations, flèches). Jamais en aplat, jamais dans le favicon.
3. **Wordmark** : « 1h12 » en minuscules, Space Grotesk 700,
   `letter-spacing: -0.03em`. Jamais « 1H12 » ni une autre fonte.
4. **Le kit n'impose pas de thème.** Chaque projet garde sa DA ; seuls le mark,
   le wordmark et l'accent sont normés. Remapper `--brand-tile`/`--brand-hands`
   sur les couleurs du projet plutôt que d'éditer les SVG.
5. Micro-signature optionnelle : durées/notations au format dérivé du domaine
   (« 3a11 » = 3 ans 11 mois), en Space Grotesk, opacité ~0.45.

## Fichiers

| Fichier | Usage |
|---|---|
| `logo/mark.svg` | Mark en `currentColor`, aiguilles découpées (transparentes) — la version à inliner partout. Attention à l'`id` du mask en cas d'inlines multiples. |
| `logo/mark-tile.svg` | Mark en variables CSS (`--brand-tile`/`--brand-hands`, fallback noir/blanc). |
| `logo/favicon.svg` | Favicon final, inversion auto via `prefers-color-scheme`. |
| `logo/apple-touch-icon.png` | 180×180 full-bleed — **obligatoire, iOS ignore les favicons SVG**. |
| `logo/logo-192.png`, `logo/logo-512.png` | Icônes PWA standard (tuile arrondie, fond transparent). |
| `logo/logo-maskable-192.png`, `logo/logo-maskable-512.png` | Icônes PWA `purpose: maskable` (full-bleed, motif en zone sûre). |
| `logo/logo-512-inverse.png` | Tuile blanche pour fonds sombres (avatars, LinkedIn). |
| `logo/logo-64.png` | Signature email (les clients email ne rendent pas le SVG). |
| `tokens.css` | Tokens de marque + `@font-face` Space Grotesk. |
| `fonts/*.woff2` | Space Grotesk latin + latin-ext. |
| `react/Logo1h12.tsx` | Composant React : mark seul ou lock-up mark + wordmark. |
| `badge/badge.html` | Badge footer « 1h12 » (mark + wordmark, lien retour vers 1h12.com). |

## Recettes d'intégration

### `<head>` (tout projet web)

```html
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
```

Copier `logo/favicon.svg` et `logo/apple-touch-icon.png` à la racine publique
(`public/` sur Next.js/Vite/TanStack Start).

### Manifest PWA

```json
"icons": [
  { "src": "/logo-192.png", "sizes": "192x192", "type": "image/png" },
  { "src": "/logo-512.png", "sizes": "512x512", "type": "image/png" },
  { "src": "/logo-maskable-192.png", "sizes": "192x192", "type": "image/png", "purpose": "maskable" },
  { "src": "/logo-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
]
```

### Projet React

Copier `react/Logo1h12.tsx` dans les composants du projet (respecter la
convention locale, ex. `src/components/logo-1h12.tsx`) :

```tsx
<Logo1h12 size={20} />                // mark seul, prend currentColor
<Logo1h12 size={20} withWordmark />   // lock-up mark + « 1h12 »
```

### Footer de chaque projet

Intégrer le badge de `badge/badge.html` (mark + « 1h12 », lien vers
https://1h12.com), adapté aux composants/styles du projet. C'est ce qui relie
visuellement l'écosystème.

### Fond de la tuile hors noir/blanc

Si la DA du projet n'est pas noir/blanc : remapper les tokens dans le CSS du
projet, ne pas éditer les SVG.

```css
:root {
  --brand-tile: /* couleur de texte du projet */;
  --brand-hands: /* couleur de fond du projet */;
}
```
