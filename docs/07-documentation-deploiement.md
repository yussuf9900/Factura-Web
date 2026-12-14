# 07 — Documentation de Déploiement

## 1. Phase actuelle : Vercel

1. Importer le dépôt `yussuf9900/Factura-Web` dans Vercel.
2. Framework détecté : **Astro** (`pnpm build` -> `dist/`).
3. Variables d'environnement optionnelles :
   - `SITE_URL` : URL canonique du site.
   - `GITHUB_TOKEN` : token lecture seule pour éviter le rate-limit GitHub au moment du build.
4. Pour le déploiement automatique depuis GitHub Actions (`deploy.yml`), renseigner les secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`.

## 2. Phase future : Migration vers un VPS

Le site généré dans `dist/` est **100 % statique**. Pour l'héberger sur un VPS :

### Option A — Nginx / Caddy

```bash
pnpm install --frozen-lockfile
pnpm build
# Copier dist/ vers /var/www/factura-web/
```

Configuration Nginx minimale :

```nginx
server {
    listen 80;
    server_name votre-domaine.tld;
    root /var/www/factura-web;
    index index.html;

    location /_astro/ {
        add_header Cache-Control "public, max-age=31536000, immutable";
    }

    location / {
        try_files $uri $uri/ /404.html;
    }
}
```
