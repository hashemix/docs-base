---
id: faq
title: FAQ
description: Frequently asked questions about MyDocs.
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

The template uses a **default-vs-latest** model with one rolling snapshot per major line:

```bash
pnpm docusaurus docs:version 1.x
```

This freezes the current `docs/` folder as `versioned_docs/version-1.x/`. The
`Version Docs` GitHub Actions workflow (`.github/workflows/docs-version.yml`) does
the same thing and updates the dropdown label. See the
[README](https://github.com/your-org/your-repo/blob/main/README.md) for the full
model, including how a superseded major stays frozen.

## How do I customize the landing page?

Edit `src/pages/index.tsx`. The template ships a marketing homepage (hero, feature
cards, and a quickstart snippet) that you can rebrand for your project.

## How do I change the primary color?

Open `src/css/custom.css` and update `--ifm-color-primary` and its variants under `:root` (light mode) and `[data-theme='dark']` (dark mode).
