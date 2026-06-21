---
id: dark-mode
title: Dark Mode
description: Customize the dark mode appearance.
sidebar_position: 3
---

# Dark Mode

MyDocs ships with full dark mode support, respecting the user's system preference by default.

## How it works

Docusaurus toggles `[data-theme='dark']` on the `<html>` element when dark mode is active. All your CSS variables under that selector override the light mode defaults.

## Customizing dark mode

Add your dark-mode-specific overrides in `src/css/custom.css`:

```css
[data-theme='dark'] {
  --ifm-background-color: #0a0d12;
  --ifm-navbar-background-color: #0a0d12;
  --ifm-color-primary: #3d9cf5;
}
```

## Default behavior

| Setting | Value |
|---|---|
| Default mode | Light |
| Respects system preference | Yes (`prefers-color-scheme`) |
| User can toggle | Yes (sun/moon button in navbar) |
| Can be disabled | Yes — set `disableSwitch: true` in config |

## Disabling dark mode

```ts title="docusaurus.config.ts"
colorMode: {
  disableSwitch: true,
  defaultMode: 'light',
},
```
