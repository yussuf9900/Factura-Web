# 10 — Registre des Décisions Architecturales (ADR)

## ADR-001 : Astro SSG + îlots React

- **Décision** : Utiliser Astro en mode statique (`output: 'static'`) avec hydratation ciblée (`client:load` / `client:visible`) uniquement pour les composants interactifs (mockups, thème, téléchargement, changelog, FAQ).
- **Justification** : Performance maximale (HTML statique léger, SEO natif), compatibilité immédiate avec Vercel et future migration triviale vers un VPS Nginx sans serveur Node requis.

## ADR-002 : Stratégie hybride GitHub Releases (Snapshot Build-Time + Revalidation Client)

- **Décision** : Récupérer les releases au moment du build Astro ET revalider côté client avec cache `localStorage` (TTL 15 min + `ETag`) et fallback.
- **Justification** : Évite les pages vides en cas de rate-limit GitHub (60 req/h sans auth), n'expose aucun secret côté frontend, et reste à jour automatiquement.

## ADR-003 : Périmètre strict des plateformes vérifiées

- **Décision** : Ne proposer que Android (`.apk`) et iOS (`.ipa` non signé via sideloading, uniquement si présent dans la release). Exclure Web, Windows, macOS et Linux tant qu'ils ne sont pas adaptés dans l'app Flutter.
- **Justification** : Garantit l'honnêteté technique et évite tout lien de téléchargement cassé ou non fonctionnel.

## ADR-004 : Design System dérivé de `lib/design.dart`

- **Décision** : Reprendre exactement la palette Cobalt `#253BB4`/`#3048CC`, les surfaces claires/sombres et les 4 tons fonctionnels de l'application Flutter.
- **Justification** : Continuité de marque immédiate entre le site web officiel et l'application mobile.
