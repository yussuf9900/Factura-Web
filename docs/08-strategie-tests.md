# 08 — Stratégie de Tests

## 1. Tests unitaires (`Vitest`)

Commande : `pnpm test`
Couverture actuelle :

- `tests/unit/github-releases.test.ts` : normalisation GitHub Releases, filtrage des drafts, extraction SHA-256, gestion du rate-limit HTTP 403 et fallback.
- `tests/unit/utils.test.ts` : formatage des tailles (`o`, `Ko`, `Mo`), dates en français, détection de plateforme (`android`, `ios`, `other`).

## 2. Tests End-to-End (`Playwright`)

Commande : `pnpm test:e2e`
Couverture actuelle (`tests/e2e/smoke.spec.ts`) :

- Chargement de l'accueil et présence du CTA principal.
- Bascule Light / Dark mode.
- Navigation complète (`/fonctionnalites`, `/telechargement`, `/changelog`, `/assistance`).

## 3. Contrôles statiques

Commande globale : `pnpm check` (`format:check` + `lint` + `typecheck` + `test`).
