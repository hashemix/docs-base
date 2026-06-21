---
id: installation
title: Installation
description: Get MyDocs running locally in under 2 minutes.
sidebar_position: 2
---

# Installation

Get the template running locally in under 2 minutes.

## Prerequisites

- **Node.js** ≥ 18.0 ([download](https://nodejs.org/))
- **npm** ≥ 9 or **yarn** ≥ 1.22

## Clone and install

```bash title="Terminal"
# 1. Fork or clone the template
git clone https://github.com/your-org/your-repo.git my-docs
cd my-docs/MyDocs

# 2. Install dependencies
npm install
```

## Start the dev server

```bash
npm start
```

This command starts a local development server at `http://localhost:3000`. Most changes are reflected live without restarting.

## Project structure

```
MyDocs/
├── docs/                    # Your documentation source files
│   ├── getting-started/
│   ├── components/
│   ├── customization/
│   ├── how-to-guides/
│   ├── api-reference/
│   └── migration/
├── src/
│   ├── css/custom.css       # ← Theme variables — start here to rebrand
│   └── pages/               # Non-doc pages (e.g. landing page)
├── static/
│   └── img/                 # Logo, favicon, images
├── docusaurus.config.ts     # ← Main config — update SITE_CONFIG at the top
├── sidebars.ts              # ← Sidebar structure
└── WHITELABEL.md            # How to rebrand this template
```

## Build for production

```bash
npm run build
```

The output is in the `build/` directory — a fully static site, ready to deploy anywhere.

## Deploy

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
  <TabItem value="github-pages" label="GitHub Pages" default>

```bash
npm run deploy
```

Requires `organizationName` and `projectName` to be set in `docusaurus.config.ts`.

  </TabItem>
  <TabItem value="vercel" label="Vercel">

```bash
npx vercel
```

Set the build command to `npm run build` and the output directory to `build`.

  </TabItem>
  <TabItem value="netlify" label="Netlify">

Set the build command to `npm run build` and the publish directory to `build`.

  </TabItem>
</Tabs>

:::tip
For a full deployment walkthrough, see the [How-to guides → Deployment](/docs/how-to-guides/deployment) page.
:::
