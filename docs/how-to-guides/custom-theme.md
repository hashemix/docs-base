---
id: custom-theme
title: Creating a Custom Theme
description: Learn how to create a fully custom theme for your docs.
sidebar_position: 2
---

# Creating a Custom Theme

This guide walks through rethemeing MyDocs for a new brand from scratch.

## Step 1 — Choose your colors

Pick a primary brand color. Use a tool like [Coolors](https://coolors.co/) or [Realtime Colors](https://www.realtimecolors.com/) to generate a full palette.

## Step 2 — Update CSS variables

Open `src/css/custom.css` and update the `:root` block:

```css
:root {
  --ifm-color-primary: #7c3aed;
  --ifm-color-primary-dark: #6d28d9;
  /* ... all shade variants */
  --ifm-font-family-base: 'Inter', sans-serif;
}
```

## Step 3 — Swap the logo

Replace `static/img/logo.svg` with your own SVG. Keep the `logo-dark.svg` variant for dark mode.

## Step 4 — Update the config

In `docusaurus.config.ts`, update the `SITE_CONFIG` block at the top of the file:

```ts
const SITE_CONFIG = {
  title: 'My Brand Docs',
  tagline: 'Documentation for My Brand.',
  url: 'https://docs.mybrand.com',
  organizationName: 'mybrand',
  projectName: 'my-repo',
  githubUrl: 'https://github.com/mybrand/my-repo',
};
```

That's it — the entire site reflects your brand.
