# MyDocs — White-Label Guide

This guide explains how to fork this template and configure it for your own project.

---

## Quick-start checklist

- [ ] Update `SITE_CONFIG` in `docusaurus.config.ts`
- [ ] Update `src/css/custom.css` — primary color + font
- [ ] Replace `static/img/logo.svg` and `static/img/logo-dark.svg`
- [ ] Replace `static/img/favicon.svg`
- [ ] Clear out the sample content in `docs/` and write your own
- [ ] Update the sidebar in `sidebars.ts`
- [ ] Create your first version snapshot (see §6)

---

## 1. Update branding

Open `docusaurus.config.ts` and find the `SITE_CONFIG` block at the top:

```ts
const SITE_CONFIG = {
  title: 'MyDocs',           // ← Your project name
  tagline: 'Beautiful...',   // ← Your tagline
  url: 'https://...',        // ← Your production URL
  baseUrl: '/',              // ← usually '/' (or '/repo/' for GitHub Pages project sites)
  organizationName: '...',   // ← GitHub org/username
  projectName: '...',        // ← GitHub repo name
  githubUrl: 'https://...',  // ← GitHub repo URL
  editUrlBase: 'https://...',// ← "Edit this page" base URL
  umamiWebsiteId: '',        // ← Umami website ID (empty = analytics disabled)
};
```

The `DEFAULT_VERSION` constant just below it controls which version is served at
`/docs` (the LTS line). See §6 for the full versioning model.

---

## 2. Change the primary color

Open `src/css/custom.css`. The primary color and its shades are the first thing in `:root`:

```css
:root {
  --ifm-color-primary: #0072e5;        /* ← Your brand color */
  --ifm-color-primary-dark: #005cc7;
  --ifm-color-primary-darker: #0054b6;
  /* ... */
}
```

Use the [Docusaurus color generator](https://docusaurus.io/docs/styling-layout#styling-your-site-with-infima) to generate all shade variants from a base color.

Don't forget to also update the dark mode variants under `[data-theme='dark']`.

---

## 3. Swap the logo

Replace these files:

| File | Purpose |
|---|---|
| `static/img/logo.svg` | Navbar + homepage hero logo (light mode) |
| `static/img/logo-dark.svg` | Navbar logo (dark mode) |
| `static/img/favicon.svg` | Browser tab icon |
| `static/img/docusaurus-social-card.jpg` | OpenGraph/social share image |

---

## 4. Change the font

The base font is the system UI stack (no network font needed); the monospace font
is IBM Plex Mono, imported at the top of `src/css/custom.css`.

To use a custom font:

```css
/* 1. Import your font */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

/* 2. Set the font variables */
:root {
  --ifm-font-family-base: 'Inter', sans-serif;
  --ifm-font-family-monospace: 'Fira Code', monospace;
}
```

---

## 5. Enable the announcement bar

In `docusaurus.config.ts`, find and uncomment the `announcementBar` block:

```ts
announcementBar: {
  id: 'announcement-v1',
  content: '🚀 v1.0.0 is out! <a href="/docs/migration/overview">See what\'s new →</a>',
  backgroundColor: 'var(--ifm-color-primary)',
  textColor: '#ffffff',
  isCloseable: true,
},
```

A commented-out "docs in beta" navbar badge is also available in the `navbar.items`
list — uncomment and repoint it to enable.

---

## 6. Versioning

This template uses a **default-vs-latest** model built around a single rolling
snapshot per major line (`1.x`, `2.x`, …):

| File | Purpose |
|---|---|
| `docs/` | In-progress docs ("current"), hidden from the site — the source for snapshots |
| `versioned_docs/version-{major}.x/` | Frozen snapshot served at `/docs/{major}.x/` |
| `versions.json` | Which snapshots exist; first entry = "latest" |
| `version-labels.json` | The label each snapshot shows in the version dropdown |
| `.docs-major` | The major that `docs/` currently describes (informational) |
| `DEFAULT_VERSION` (in `docusaurus.config.ts`) | Which snapshot is served at `/docs` |

### Cut a new version

```bash
pnpm docusaurus docs:version 1.x
```

This:
- Copies `docs/` → `versioned_docs/version-1.x/`
- Copies `sidebars.ts` → `versioned_sidebars/version-1.x-sidebars.json`
- Adds `1.x` to `versions.json`

Then set the dropdown label in `version-labels.json`:

```json
{ "1.x": { "label": "1.0.0", "banner": "none" } }
```

### Refresh an existing snapshot

Because snapshots are rolling (always `{major}.x`), refreshing one means deleting
it and recreating it. The `.github/workflows/docs-version.yml` workflow does this
for you (run it via `workflow_dispatch`), or do it locally:

```bash
rm -rf versioned_docs/version-1.x versioned_sidebars/version-1.x-sidebars.json
node -e "const fs=require('fs');const v=JSON.parse(fs.readFileSync('versions.json'));const i=v.indexOf('1.x');if(i>=0)v.splice(i,1);fs.writeFileSync('versions.json',JSON.stringify(v,null,2)+'\n');"
# flip the config so docs:version can load with an empty versions.json
sed -i '' -e 's/includeCurrentVersion: false/includeCurrentVersion: true/' \
          -e "s/lastVersion: DEFAULT_VERSION/lastVersion: 'current'/" docusaurus.config.ts
pnpm docusaurus docs:version 1.x
# restore the config
sed -i '' -e 's/includeCurrentVersion: true/includeCurrentVersion: false/' \
          -e "s/lastVersion: 'current'/lastVersion: DEFAULT_VERSION/" docusaurus.config.ts
```

> The config flip is needed when `1.x` is your *only* version — removing it
> empties `versions.json`, which `docs:version` can't load while
> `includeCurrentVersion: false`. The workflow handles this automatically; with
> two or more majors you can omit the flip lines.

### Add a new major

1. Rewrite `docs/` to describe the new major and update `.docs-major`.
2. Trigger `Version Docs` (`workflow_dispatch`) with e.g. `2.0.0` — it snapshots
   `docs/` into `version-2.x/` and sets its label.
3. If the new major should become the default, set `DEFAULT_VERSION` in
   `docusaurus.config.ts`.

The first entry of `versions.json` is shown as `(latest)` in the dropdown, while
`DEFAULT_VERSION` remains the `/docs` landing version — so an LTS line can stay
pinned even after a newer major ships.

### Auto-versioning on release

Disabled by default (see the toggle at the top of `.github/workflows/docs-version.yml`).
Un-comment the `release:` trigger and set your release tag prefix to enable it.

---

## 7. Analytics (Umami, optional)

The template ships with [Umami](https://umami.is/) tracking wired in, disabled by
default. Set `umamiWebsiteId` in `SITE_CONFIG` to enable it for production builds.

```ts
umamiWebsiteId: '00000000-0000-0000-0000-000000000000',
```

The tracker is injected via `headTags` in `docusaurus.config.ts`, and
`src/theme/Root/index.tsx` instruments search queries, code-block copy buttons,
and outbound links. No further changes are needed.

---

## 8. Switch to Algolia search (optional)

The template ships with local search. To upgrade to Algolia DocSearch:

1. Apply at [docsearch.algolia.com](https://docsearch.algolia.com/) (free for open-source docs)
2. Receive your `appId`, `apiKey`, and `indexName`
3. In `docusaurus.config.ts`, remove the local search plugin from `plugins`
4. Add to `themeConfig`:

```ts
algolia: {
  appId: 'YOUR_APP_ID',
  apiKey: 'YOUR_SEARCH_API_KEY',
  indexName: 'YOUR_INDEX_NAME',
  contextualSearch: true,
},
```

---

## 9. Managing Content

### Creating a new page

1. Create a new `.md` or `.mdx` file inside the `docs/` folder (e.g. `docs/my-new-page.mdx`).
2. Add the required frontmatter at the top of the file:
   ```mdx
   ---
   title: My New Page
   description: This is my new page.
   ---
   # My New Page
   ```
3. Open `sidebars.ts` and add the new file's path (relative to the `docs/` folder) to the desired sidebar section. For example: `'my-new-page'`.

### Creating a new category and sub-pages

1. Organize your `.md` files in a new subfolder, for example `docs/advanced-topics/`.
2. Open `sidebars.ts` and add a new category object to `mainSidebar`:

```ts
{
  type: 'category',
  label: 'Advanced Topics',
  collapsible: true,
  collapsed: true, // true means it's closed by default
  items: [
    'advanced-topics/overview',
    'advanced-topics/security',
  ],
},
```

### Hiding the Table of Contents (TOC)

Add `hide_table_of_contents: true` to the page's frontmatter:

```mdx
---
title: Overview
description: ...
hide_table_of_contents: true
---
```

---

## 10. Advanced Visual Customization

### Changing collapsible icons

By default, the sidebar uses Docusaurus's default caret icons for collapsible categories. To customize them, edit the `.menu__caret` selector in `src/css/custom.css`.

For example, to use +/- icons instead of arrows:

```css
/* Hide default arrow */
.menu__caret::before {
  content: '+';
  transform: none !important;
  background: none;
  font-size: 1.2rem;
  line-height: 1;
}

/* Change to minus when category is open */
.menu__list-item--collapsed .menu__caret::before {
  content: '-';
}
```

### Customizing admonitions (alert boxes)

The template uses customized, MUI-inspired admonitions (info, tip, warning, danger).
You can change their background colors, borders, and icons by modifying `src/css/custom.css`:

```css
/* Change info background and border */
.admonition.alert--info {
  background: rgba(0, 114, 229, 0.1); /* make it slightly more opaque */
  border-left: 4px solid var(--ifm-color-primary); /* solid colored left border */
}

/* To change the icon completely, target the SVG */
.admonition.alert--info .admonition-icon svg {
  display: none; /* Hide default icon */
}
/* Then use a background-image for a custom icon */
.admonition.alert--info .admonition-icon {
  background-image: url('/img/custom-info-icon.svg');
}
```

### Customizing the code blocks

The code blocks feature syntax highlighting (oneLight/oneDark), a title bar, and a
copy button. They are styled using the following CSS classes in `custom.css`:

- `.prism-code` - The main code block container.
- `div[class*='codeBlockTitle']` - The title bar showing the filename or language.
- `div[class*='codeBlockContent'] button[class*='copyButton']` - The copy-to-clipboard button.

To change the background color of the code block, update the CSS variable:

```css
:root {
  --code-block-bg: #282a36; /* e.g., switch to Dracula background color */
}
```

### Diff / added / removed line highlighting

Code blocks support magic comments for highlighting:

````mdx
```js
// highlight-next-line
const visible = true;
// add-start
const added = true;
// add-end
// delete-start
const removed = false;
// delete-end
```
````

Green/red styling for added/removed lines is defined by `.code-block-added-line`
and `.code-block-removed-line` in `src/css/custom.css`.
