# 09 — Roadmap

## V1.0.0 (Actuelle)

- Architecture statique Astro + React + TypeScript strict + Tailwind v4.
- Design System aligné sur `lib/design.dart` (Light & Dark mode).
- Pages Accueil, Fonctionnalités, Téléchargement, Changelog, Assistance et Légales.
- Service GitHub Releases avec validation Zod, cache TTL/ETag et fallback.
- Déploiement Vercel + documentation complète.

## V1.1.0 (Prochaine itération)

- Intégration des captures d'écran réelles de Factura dans `src/assets/screenshots/`.
- Activation du workflow `release.yml` sur `yussuf9900/Factura` pour automatiser la publication `.apk` et `.ipa`.
- Vérification score Lighthouse > 95 en production.

## V2.0.0 (Évolutions futures)

- Support des builds Desktop (Windows, macOS, Linux) une fois l'application Flutter adaptée (`sqflite_common_ffi`).
- Migration éventuelle vers VPS avec domaine personnalisé.
