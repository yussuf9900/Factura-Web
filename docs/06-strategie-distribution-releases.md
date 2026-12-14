# 06 — Stratégie de Distribution des Releases

## 1. Flux automatisé (sans Mac local)

1. Un tag `vX.Y.Z` est poussé sur `yussuf9900/Factura`.
2. Le workflow `docs/flutter-release-template/release.yml` (à placer dans `Factura/.github/workflows/release.yml`) :
   - exécute `flutter analyze` et `flutter test` ;
   - compile l'APK Android (`flutter build apk --release`) sur `ubuntu-latest` ;
   - compile l'IPA iOS non signé (`flutter build ios --release --no-codesign`) sur `macos-latest` ;
   - génère les fichiers `.sha256` et les inclut dans les notes de release ;
   - publie la GitHub Release et déclenche `repository_dispatch` (`factura-release-published`) vers `Factura-Web`.
3. `Factura-Web` se rebuilde avec le dernier instantané et déploie sur Vercel.

## 2. Cache, ETag et Fallback

- **Build-time** : snapshot statique embarqué dans les pages `/`, `/telechargement` et `/changelog`.
- **Runtime client** : revalidation via `If-None-Match` (`ETag`) avec cache `localStorage` (TTL 15 min).
- **Rate-limit / Offline** : en cas de HTTP 403/429 ou d'erreur réseau, bascule automatique sur le cache ou le snapshot statique avec message informatif.
