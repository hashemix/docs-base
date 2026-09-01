---
id: cli
title: CLI
description: All available pnpm commands.
---

# CLI

Available commands via `pnpm` from the project root.

| Command | Description |
|---|---|
| `pnpm start` | Start the local dev server at `http://localhost:3000` |
| `pnpm build` | Build the static site to `build/` |
| `pnpm serve` | Serve the built site locally |
| `pnpm clear` | Clear the Docusaurus cache |
| `pnpm typecheck` | Run TypeScript type checking |

## Versioning commands

| Command | Description |
|---|---|
| `pnpm docusaurus docs:version 1.x` | Snapshot current `docs/` into `versioned_docs/version-1.x/` |
| `pnpm docusaurus docs:version:delete 1.x` | Delete a version snapshot |

See [README.md](https://github.com/your-org/your-repo/blob/main/README.md) for the full
default-vs-latest versioning model and the `Version Docs` GitHub Actions workflow.

## Swizzling (advanced)

```bash
# List all swizzlable components
pnpm docusaurus swizzle @docusaurus/theme-classic -- --list

# Swizzle a component (wrap mode — recommended)
pnpm docusaurus swizzle @docusaurus/theme-classic NavbarLogo --wrap --typescript
```
