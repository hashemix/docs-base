---
id: configuration
title: Configuration
description: All docusaurus.config.ts options explained.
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
| `umamiWebsiteId` | `string` | Umami website ID (empty = analytics disabled) |

## Versioning

```ts
const DEFAULT_VERSION = '1.x'; // served at /docs (the LTS line)

docs: {
  lastVersion: DEFAULT_VERSION,
  includeCurrentVersion: false, // hide the in-progress docs/ folder
  versions: versionLabelsWithLatest, // built from versions.json + version-labels.json
},
```

Versions are managed through three files — see [README.md](https://github.com/your-org/your-repo/blob/main/README.md):

| File | Purpose |
|---|---|
| `versions.json` | Which snapshots exist; first entry = "latest" |
| `version-labels.json` | The label shown for each snapshot in the dropdown |
| `.docs-major` | The major that `docs/` currently describes |

Run `pnpm docusaurus docs:version 1.x` (or the `Version Docs` workflow) to snapshot the current `docs/` into `versioned_docs/version-1.x/`.

## Announcement bar

Uncomment this block in `themeConfig` to enable:

```ts
announcementBar: {
  id: 'announcement-v1',
  content: '🚀 v1.0.0 is out! <a href="/docs/migration/overview">See what\'s new →</a>',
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

## Analytics

The template ships with Umami analytics wired in, disabled by default. Set
`umamiWebsiteId` in `SITE_CONFIG` to enable it for production builds.
