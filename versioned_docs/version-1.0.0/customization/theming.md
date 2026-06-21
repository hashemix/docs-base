---
id: theming
title: Theming
description: Change colors, fonts, and spacing to match your brand.
sidebar_position: 2
---

# Theming

All visual tokens are CSS custom properties defined in `src/css/custom.css`. You can retheme the entire site by changing values in the `:root` block.

## Primary color

The most impactful change. Update the primary color and its shades:

```css title="src/css/custom.css"
:root {
  --ifm-color-primary: #7c3aed;          /* ← Your brand color */
  --ifm-color-primary-dark: #6d28d9;
  --ifm-color-primary-darker: #5b21b6;
  --ifm-color-primary-darkest: #4c1d95;
  --ifm-color-primary-light: #8b5cf6;
  --ifm-color-primary-lighter: #a78bfa;
  --ifm-color-primary-lightest: #c4b5fd;
}
```

:::tip
Use the [Docusaurus color generator](https://docusaurus.io/docs/styling-layout#styling-your-site-with-infima) to generate all the shade variants from your base color.
:::

## Typography

Change the body and code font families:

```css
:root {
  --ifm-font-family-base: 'Inter', sans-serif;
  --ifm-font-family-monospace: 'Fira Code', monospace;
}
```

Don't forget to load the font in the same file:

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
```

## Dark mode colors

Override the dark theme separately under `[data-theme='dark']`:

```css
[data-theme='dark'] {
  --ifm-color-primary: #a78bfa;   /* lighter for dark bg */
  --ifm-background-color: #0f0f14;
  --ifm-navbar-background-color: #0f0f14;
}
```

## Spacing & layout

```css
:root {
  --ifm-navbar-height: 57px;       /* navbar height */
  --doc-sidebar-width: 240px;      /* sidebar width */
  --content-max-width: 860px;      /* main content max width */
}
```
