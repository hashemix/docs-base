---
id: configuration
title: Configuration
description: All docusaurus.config.ts options explained.
sidebar_position: 2
---

# Configuration

The `SITE_CONFIG` object at the top of `docusaurus.config.ts` is the white-label entry point.

## SITE_CONFIG

| Field | Type | Description |
|---|---|---|
| `title` | `string` | Site name shown in the navbar and browser tab |
| `tagline` | `string` | Short description used in meta tags |
| `url` | `string` | Production URL (e.g. `https://docs.mybrand.com`) |
| `baseUrl` | `string` | Base path (usually `/`, or `/my-repo/` for GitHub Pages) |
| `organizationName` | `string` | GitHub org or username |
| `projectName` | `string` | GitHub repository name |
| `githubUrl` | `string` | Full GitHub URL shown in the navbar |
| `editUrlBase` | `string` | Base URL for "Edit this page" links |
| `currentVersion` | `string` | The "Next" version label (e.g. `1.0.0`) |

## Versioning

```ts
docs: {
  lastVersion: 'current',      // which version is shown at /docs (no prefix)
  versions: {
    current: {
      label: '1.0.0 (Next)',   // label in version dropdown
      path: 'next',            // URL path prefix for this version
      badge: true,             // show a "Next" badge
    },
  },
},
```

When you run `npm run docusaurus docs:version X.Y.Z`, a new entry is added to `versions.json` and a snapshot is created in `versioned_docs/`.

## Announcement bar

Uncomment this block in `themeConfig` to enable:

```ts
announcementBar: {
  id: 'announcement-v2',
  content: '🚀 v2.0 is out! <a href="/docs/migration">See what\'s new →</a>',
  backgroundColor: 'var(--ifm-color-primary)',
  textColor: '#ffffff',
  isCloseable: true,
},
```

## Search

The template uses `@easyops-cn/docusaurus-search-local`. To switch to Algolia:

1. Remove the plugin from the `plugins` array
2. Add to `themeConfig`:

```ts
algolia: {
  appId: 'YOUR_APP_ID',
  apiKey: 'YOUR_SEARCH_API_KEY',
  indexName: 'YOUR_INDEX_NAME',
},
```
