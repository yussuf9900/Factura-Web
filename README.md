# Factura Web

Site officiel, vitrine et portail de distribution de l'application mobile **Factura** (`https://github.com/yussuf9900/Factura`).

## Stack technique

- **Astro** (SSG) + **React** + **TypeScript** (strict)
- **Tailwind CSS v4** + **Motion** + **Lucide Icons**
- **Zod** (validation des réponses GitHub Releases API)
- **Vitest** & **Playwright** (tests unitaires et E2E)
- **Vercel** (hébergement initial) → prêt pour migration VPS (`dist/`)

## Démarrage rapide

```bash
pnpm install
git config core.hooksPath .githooks
pnpm dev
```

## Commandes disponibles

| Commande        | Description                                      |
| :-------------- | :----------------------------------------------- |
| `pnpm dev`      | Serveur de développement Astro                   |
| `pnpm build`    | Build statique de production dans `dist/`        |
| `pnpm preview`  | Prévisualisation du build local                  |
| `pnpm check`    | Formatage + ESLint + Typecheck + Tests unitaires |
| `pnpm test`     | Tests unitaires (Vitest)                         |
| `pnpm test:e2e` | Tests End-to-End (Playwright)                    |

## Documentation

Toute la documentation technique et fonctionnelle se trouve dans le dossier [`docs/`](./docs/).
