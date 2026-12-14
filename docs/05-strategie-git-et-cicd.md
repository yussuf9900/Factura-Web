# 05 — Stratégie Git et CI/CD

## 1. Stratégie Git (`Factura-Web`)

- **Modèle** : GitHub Flow (`main` toujours déployable + branches courtes `feature/*`, `fix/*`, `docs/*`, `chore/*`).
- **Commits** : Conventional Commits vérifiés localement par `.githooks/commit-msg`.
- **Pre-commit** : `.githooks/pre-commit` exécute `pnpm format:check`, `pnpm lint` et `pnpm typecheck`.
- **Versioning** : Semantic Versioning (`vX.Y.Z`).

Activation des hooks après clone :

```bash
git config core.hooksPath .githooks
```

## 2. Pipelines GitHub Actions

- **`.github/workflows/ci.yml`** : exécuté sur chaque push et PR vers `main` (format, ESLint, typecheck, Vitest, Astro build).
- **`.github/workflows/deploy.yml`** : déploie vers Vercel sur push `main` ou lors d'un `repository_dispatch` (`factura-release-published`) déclenché par `yussuf9900/Factura`.
