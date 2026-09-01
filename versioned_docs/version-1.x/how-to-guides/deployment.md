---
id: deployment
title: Deployment
description: Deploy your docs to GitHub Pages, Vercel, or Netlify.
---

# Deployment

MyDocs builds to a fully static site — deploy it anywhere.

## Build

```bash
pnpm build
```

The output is in `build/`. Every file is static HTML, CSS, and JS — no server required.

## GitHub Pages (GitHub Actions)

The template ships with `.github/workflows/docs.yml`, which builds the site and
deploys it to GitHub Pages on every push to `main`.

1. Enable GitHub Pages in your repo settings (source: **GitHub Actions**).
2. Set `url` and `baseUrl` in `docusaurus.config.ts` to match your deployment
   (e.g. `baseUrl: '/my-repo/'` for a project site).
3. Push to `main` — the workflow builds and deploys automatically.

## Vercel

1. Import your repo at [vercel.com/new](https://vercel.com/new)
2. Set:
   - **Framework**: Other
   - **Build command**: `pnpm build`
   - **Output directory**: `build`
3. Deploy

## Netlify

1. Connect your repo at [app.netlify.com](https://app.netlify.com)
2. Set:
   - **Build command**: `pnpm build`
   - **Publish directory**: `build`
3. Deploy

## Custom server (nginx)

```nginx
server {
  listen 80;
  root /var/www/docs/build;
  index index.html;

  location / {
    try_files $uri $uri/ /index.html;
  }
}
```
