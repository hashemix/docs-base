---
id: faq
title: FAQ
description: Frequently asked questions about MyDocs.
sidebar_position: 4
---

# FAQ

## Can I use this template for a commercial project?

Yes. The template is MIT licensed. Fork it, modify it, and use it for any project — open source or commercial.

## How do I remove the blog?

Blog is already disabled in this template. To re-enable it, set `blog: { ... }` in `docusaurus.config.ts` (it's set to `false` by default).

## How do I switch from local search to Algolia?

See the [WHITELABEL.md](https://github.com/your-org/your-repo/blob/main/WHITELABEL.md) guide. In short:

1. Apply for [Algolia DocSearch](https://docsearch.algolia.com/)
2. Remove `@easyops-cn/docusaurus-search-local` from `plugins`
3. Add `algolia: { appId, apiKey, indexName }` to `themeConfig`

## How do versioning snapshots work?

When you're ready to release a new version:

```bash
npm run docusaurus docs:version 2.0.0
```

This freezes the current `docs/` folder as `versioned_docs/version-2.0.0/`. The version dropdown in the navbar updates automatically.

## How do I add a custom landing page?

Edit `src/pages/index.tsx`. The template includes a minimal landing page that redirects to the docs overview.

## How do I change the primary color?

Open `src/css/custom.css` and update `--ifm-color-primary` and its variants under `:root` (light mode) and `[data-theme='dark']` (dark mode).
