# 01 — Cahier des charges — Factura Web

## 1. Contexte et objectif

**Factura** (`https://github.com/yussuf9900/Factura`) est une application mobile Flutter 100 % locale (SQLite) destinée à la gestion de catalogue produits/services, à l'édition de factures PDF/PNG en F CFA et à la sauvegarde autonome JSON.

**Factura Web** est la plateforme officielle de présentation et de distribution automatisée de l'application.

## 2. Périmètre fonctionnel

- **Accueil (`/`)** : proposition de valeur, CTA téléchargement, mockup interactif fidèle aux 4 onglets, modules clés, cas d'utilisation, dernière version, FAQ, footer.
- **Fonctionnalités (`/fonctionnalites`)** : détail des 4 modules réels (`Catalogue`, `Factures`, `Profil`, `Sauvegardes`) et de leurs bénéfices.
- **Téléchargement (`/telechargement`)** : détection de plateforme, récupération automatique depuis GitHub Releases, téléchargement direct `.apk` (Android) et `.ipa` non signé (iOS), taille, date, SHA-256, instructions d'installation, anciennes versions, fallback en cas d'indisponibilité.
- **Changelog (`/changelog`)** : notes de version depuis GitHub Releases avec filtre Stable / Préversion.
- **Assistance (`/assistance`)** : FAQ, guide d'installation, liens pré-remplis vers GitHub Issues.
- **Pages légales** : `/confidentialite`, `/conditions`, `/mentions-legales`.

## 3. Contraintes non fonctionnelles

- Architecture statique performante (Astro SSG + îlots React).
- TypeScript strict, zéro secret exposé côté client.
- Accessibilité WCAG 2.2 AA, mode clair et mode sombre.
- SEO technique (`sitemap-index.xml`, `robots.txt`, Open Graph, JSON-LD).
