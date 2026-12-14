# 03 — Design System

Le Design System de **Factura Web** dérive directement de `lib/design.dart` de l'application Flutter afin d'assurer une cohérence visuelle totale.

## 1. Couleurs & Thèmes (Light / Dark)

| Token             | Mode Clair | Mode Sombre | Usage                |
| :---------------- | :--------- | :---------- | :------------------- |
| `--bg`            | `#F4F6FC`  | `#121625`   | Fond principal       |
| `--surface`       | `#FFFFFF`  | `#1B2034`   | Cartes et panneaux   |
| `--surface-muted` | `#EEF1FC`  | `#262D45`   | Surfaces secondaires |
| `--border`        | `#DCE2F3`  | `#3C4562`   | Bordures subtiles    |
| `--text`          | `#151F40`  | `#F1F3FF`   | Texte principal      |
| `--text-muted`    | `#4A5779`  | `#C7CDE3`   | Texte secondaire     |
| `--primary`       | `#3048CC`  | `#BFC7FF`   | Actions principales  |

## 2. Tons fonctionnels (`FacturaTone`)

- **Catalogue (Cobalt)** : `#253BB4` / `#A9F4D9`
- **Factures (Jade)** : `#095346` / `#D7F2A0`
- **Profil (Plum)** : `#663569` / `#FFC8A5`
- **Sauvegardes (Navy)** : `#1B3358` / `#B8E0FF`

## 3. Typographie & Motion

- Police UI : `Plus Jakarta Sans` / `Inter` / pile système.
- Police technique (versions, SHA-256) : `JetBrains Mono`.
- Courbe d'animation : `cubic-bezier(0.22, 1, 0.36, 1)` (identique à `_motionEase`), désactivée si `prefers-reduced-motion: reduce`.
