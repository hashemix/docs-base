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
- [ ] Create your first version snapshot

---

## 1. Update branding

Open `docusaurus.config.ts` and find the `SITE_CONFIG` block at the top:

```ts
const SITE_CONFIG = {
  title: 'MyDocs',           // ← Your project name
  tagline: 'Beautiful...',   // ← Your tagline
  url: 'https://...',        // ← Your production URL
  organizationName: '...',   // ← GitHub org/username
  projectName: '...',        // ← GitHub repo name
  githubUrl: 'https://...',  // ← GitHub repo URL
  editUrlBase: 'https://...',// ← "Edit this page" base URL
  currentVersion: '1.0.0',  // ← Your current version
};
```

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
| `static/img/logo.svg` | Navbar logo (light mode) |
| `static/img/logo-dark.svg` | Navbar logo (dark mode) |
| `static/img/favicon.svg` | Browser tab icon |

---

## 4. Change the font

In `src/css/custom.css`:

```css
/* 1. Import your font */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

/* 2. Set the font variable */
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
  id: 'announcement-v2',
  content: '🚀 v2.0 is out! <a href="/docs/migration">See what\'s new →</a>',
  backgroundColor: 'var(--ifm-color-primary)',
  textColor: '#ffffff',
  isCloseable: true,
},
```

---

## 6. Set up versioning

### Release a new version

When you're ready to cut a release:

```bash
cd MyDocs
npm run docusaurus docs:version 2.0.0
```

This:
- Copies `docs/` → `versioned_docs/version-2.0.0/`
- Copies `sidebars.ts` → `versioned_sidebars/version-2.0.0-sidebars.json`
- Adds `2.0.0` to `versions.json`

The navbar version dropdown automatically shows the new version.

### Configure version labels

In `docusaurus.config.ts`, add entries to the `versions` map:

```ts
versions: {
  current: {
    label: '3.0.0 (Next)',
    path: 'next',
  },
  '2.0.0': {
    label: '2.0.0',
    path: '2.0.0',
    banner: 'none',
  },
  '1.0.0': {
    label: '1.0.0',
    path: '1.0.0',
    banner: 'unmaintained',  // shows a banner warning
  },
},
```

---

## 7. Switch to Algolia search (optional)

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

## 8. Managing Content

### Creating a new page

1. Create a new `.md` or `.mdx` file inside the `docs/` folder (e.g. `docs/my-new-page.mdx`).
2. Add the required frontmatter at the top of the file:
   ```mdx
   ---
   id: my-new-page
   title: My New Page
   description: This is my new page.
   ---
   # My New Page
   ```
3. Open `sidebars.ts` and add the new file's path (relative to the `docs/` folder) to the desired sidebar section. For example: `'my-new-page'`.

### Creating a new category and sub-pages

To create a new category in the sidebar that groups multiple pages together:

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

If you have a landing page or a page that doesn't need the right-side Table of Contents, simply add `hide_table_of_contents: true` to the page's frontmatter:

```mdx
---
id: overview
title: Overview
hide_table_of_contents: true
---
```

---

## 9. Advanced Visual Customization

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

The code blocks in this template feature a dark background with an upper title bar and copy button. These are styled using the following CSS classes in `custom.css`:

- `.prism-code` - The main code block container.
- `div[class*='codeBlockTitle']` - The title bar showing the filename or language.
- `div[class*='codeBlockContent'] button[class*='copyButton']` - The copy-to-clipboard button.

To change the background color of the code block, simply update the CSS variable:

```css
:root {
  --code-block-bg: #282a36; /* e.g., switch to Dracula background color */
}
```
