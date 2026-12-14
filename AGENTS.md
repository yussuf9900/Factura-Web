# AGENTS.md — Instructions pour agents IA sur Factura-Web

## Contexte du projet

**Factura-Web** est le site officiel de l'application mobile Flutter **Factura** (`yussuf9900/Factura`).

- Ne jamais inventer de fonctionnalités absentes de l'application Flutter réelle.
- Ne jamais proposer de plateforme au téléchargement sans binaire vérifié dans GitHub Releases.
- Ne jamais exposer de token ou secret dans le code client (`src/components/`, `src/pages/`).

## Conventions strictes

- **Langue** : Interface et documentation en français.
- **TypeScript** : Mode strict (`noUncheckedIndexedAccess`, `strict: true`). Valider toute donnée externe avec Zod.
- **Commits** : Conventional Commits obligatoires (`.githooks/commit-msg`).
- **Qualité** : Toujours exécuter `pnpm check` et `pnpm build` avant de conclure une tâche.
- **Design System** : Conserver les tokens CSS de `src/styles/global.css` alignés sur `lib/design.dart` de l'application Flutter.
