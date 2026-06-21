---
id: cli
title: CLI
description: All available npm run commands.
sidebar_position: 3
---

# CLI

Available commands via `npm run` from the `MyDocs/` directory.

| Command | Description |
|---|---|
| `npm start` | Start the local dev server at `http://localhost:3000` |
| `npm run build` | Build the static site to `build/` |
| `npm run serve` | Serve the built site locally |
| `npm run deploy` | Deploy to GitHub Pages |
| `npm run clear` | Clear the Docusaurus cache |
| `npm run typecheck` | Run TypeScript type checking |

## Versioning commands

| Command | Description |
|---|---|
| `npm run docusaurus docs:version X.Y.Z` | Snapshot current `docs/` as version `X.Y.Z` |
| `npm run docusaurus docs:version:delete X.Y.Z` | Delete a version snapshot |

## Swizzling (advanced)

```bash
# List all swizzlable components
npm run docusaurus swizzle @docusaurus/theme-classic -- --list

# Swizzle a component (wrap mode — recommended)
npm run docusaurus swizzle @docusaurus/theme-classic NavbarLogo --wrap --typescript
```
