---
id: installation
title: Installation
description: Get MyDocs running locally in under 2 minutes.
---

# Installation

Get the template running locally in under 2 minutes.

## Prerequisites

- **Node.js** ≥ 20 ([download](https://nodejs.org/))
- **pnpm** ≥ 9 ([install](https://pnpm.io/installation))

## Clone and install

```bash title="Terminal"
# 1. Fork or clone the template
git clone https://github.com/your-org/your-repo.git my-docs
cd my-docs

# 2. Install dependencies
pnpm install
```

## Start the dev server

```bash
pnpm start
```

This command starts a local development server at `http://localhost:3000`. Most changes are reflected live without restarting.

## Project structure

```
.
├── docs/                    # Your documentation source files (the working version)
│   ├── getting-started/
│   ├── components/
│   ├── customization/
│   ├── how-to-guides/
│   ├── api-reference/
│   └── migration/
├── versioned_docs/          # Frozen per-major snapshots (e.g. version-1.x/)
├── src/
│   ├── css/custom.css       # ← Theme variables — start here to rebrand
│   ├── theme/Root/          # Umami analytics wiring
│   └── pages/               # Non-doc pages (e.g. landing page)
├── static/
│   └── img/                 # Logo, favicon, images
├── docusaurus.config.ts     # ← Main config — update SITE_CONFIG at the top
├── sidebars.ts              # ← Sidebar structure
├── versions.json            # ← Which version snapshots exist
├── version-labels.json      # ← Dropdown labels per version
├── .github/workflows/       # Deploy + versioning automation
└── WHITELABEL.md            # How to rebrand this template
```

## Build for production

```bash
pnpm build
```

The output is in the `build/` directory — a fully static site, ready to deploy anywhere.

## Deploy

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
  <TabItem value="github-actions" label="GitHub Actions" default>

The template ships with `.github/workflows/docs.yml`, which builds and deploys to
GitHub Pages on every push to `main`. No setup needed beyond enabling GitHub Pages
for your repo.

  </TabItem>
  <TabItem value="vercel" label="Vercel">

```bash
npx vercel
```

Set the build command to `pnpm build` and the output directory to `build`.

  </TabItem>
  <TabItem value="netlify" label="Netlify">

Set the build command to `pnpm build` and the publish directory to `build`.

  </TabItem>
</Tabs>

:::tip
For a full deployment walkthrough, see the [How-to guides → Deployment](/docs/how-to-guides/deployment) page.
:::
