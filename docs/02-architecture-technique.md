# 02 — Architecture Technique

## 1. Stack retenue

- **Framework** : Astro 7 (génération statique `output: 'static'`) + îlots React 19.
- **Langage** : TypeScript en mode `strict` (`astro/tsconfigs/strictest`).
- **Styles** : Tailwind CSS v4 + tokens CSS inspirés de `lib/design.dart`.
- **Animations & Icônes** : `motion/react` (respect de `prefers-reduced-motion`) et `lucide-react`.
- **Validation** : `zod` pour la validation des réponses externes (GitHub Releases API).

## 2. Couches applicatives

- `src/config/site.ts` : configuration centralisée (navigation, URLs GitHub, mainteneur).
- `src/services/github-releases.ts` : client GitHub API avec séparation build-time / client-time, validation Zod, cache `localStorage` (TTL 15 min + `ETag`) et fallback sur snapshot statique.
- `src/lib/` : fonctions pures (`formatFileSize`, `formatDateFr`, `detectUserPlatform`, `cn`).
- `src/components/` : UI réutilisable (`ui/`), layout (`layout/`), marketing (`marketing/`), distribution (`releases/`).
- `src/pages/` : routes statiques Astro.

## 3. Sécurité

- Aucun token GitHub dans le bundle client (`GITHUB_TOKEN` utilisé uniquement au build CI).
- Sanitisation basique du Markdown des notes de release avant injection HTML.
- Headers de sécurité configurés dans `vercel.json` (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).
