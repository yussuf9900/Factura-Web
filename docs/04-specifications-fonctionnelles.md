# 04 — Spécifications Fonctionnelles

## 1. Portail de téléchargement (`/telechargement`)

- Détecte le système de l'utilisateur (`Android`, `iOS`, ou `Ordinateur / Autre`).
- Sélectionne par défaut l'onglet correspondant à l'appareil mobile détecté.
- Affiche pour la dernière release stable : tag, date de publication FR, nom du fichier, taille formatée, lien direct de téléchargement, et hash SHA-256 copiable (si présent dans les notes ou un fichier `.sha256`).
- Affiche des instructions d'installation adaptées (APK Android vs IPA non signé iOS via AltStore/SideStore/Sideloadly).
- Liste les versions antérieures avec leurs binaires associés.
- Gère proprement l'état vide (0 release) et les erreurs/rate-limit GitHub via le snapshot build-time.

## 2. Changelog (`/changelog`)

- Liste toutes les releases non-brouillons triées par date décroissante.
- Permet de filtrer : `Toutes`, `Stables`, `Préversions`.
- Rend les notes Markdown publiées sur GitHub.

## 3. Assistance (`/assistance`)

- Propose deux liens pré-remplis vers GitHub Issues (`[Bug]` et `[Idée]`).
- Regroupe le guide d'installation et la FAQ interactive.
