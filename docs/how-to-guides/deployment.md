---
id: deployment
title: Deployment
description: Deploy your docs to GitHub Pages, Vercel, or Netlify.
sidebar_position: 3
---

# Deployment

MyDocs builds to a fully static site — deploy it anywhere.

## Build

```bash
npm run build
```

The output is in `build/`. Every file is static HTML, CSS, and JS — no server required.

## GitHub Pages

1. Set `organizationName` and `projectName` in `docusaurus.config.ts`
2. Run:

```bash
npm run deploy
```

This pushes the `build/` output to the `gh-pages` branch.

## Vercel

1. Import your repo at [vercel.com/new](https://vercel.com/new)
2. Set:
   - **Framework**: Other
   - **Build command**: `cd MyDocs && npm run build`
   - **Output directory**: `MyDocs/build`
3. Deploy

## Netlify

1. Connect your repo at [app.netlify.com](https://app.netlify.com)
2. Set:
   - **Build command**: `cd MyDocs && npm run build`
   - **Publish directory**: `MyDocs/build`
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
