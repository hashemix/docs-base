# Documentation Site

A white-label documentation site built with [Docusaurus](https://docusaurus.io/) and managed with [pnpm](https://pnpm.io/).

## Quick start

```bash
pnpm install        # first time / after package.json changes
pnpm start          # dev server with hot reload
pnpm build          # production build → build/
pnpm typecheck      # TypeScript check
```

Requires Node >= 20.

## How docs are organized

| Path | What it is | Editable? |
|------|-----------|-----------|
| `docs/` | In-progress docs ("current") — hidden from the site, used as the source for future snapshots | ✅ yes |
| `versioned_docs/version-{major}.x/` | Frozen snapshot per major line (e.g. `/docs/1.x/`) | ✅ manual |
| `versions.json` / `version-labels.json` | Which snapshots exist / what the dropdown displays | ✅ manual (see "Version model") |
| `sidebars.ts` | Navigation for the latest docs **and** the template for snapshot sidebars | ✅ yes |
| `.docs-major` | The major that `docs/` currently describes (e.g. `1`) — informational only | ✅ manual |

Snapshot URLs are stable (`/docs/1.x/…` never changes). Only the displayed label is bumped by hand (`1.0.0` → `1.1.0` → …).

## Version model

The site deliberately decouples **default** from **latest**:

- The first entry of `versions.json` is the **latest** and is shown in the
  dropdown with a `(latest)` suffix.
- `lastVersion` in `docusaurus.config.ts` pins the **default** version (served
  at `/docs`) — set via the `DEFAULT_VERSION` constant.
- The in-progress `docs/` folder ("current") is hidden from the site via
  `includeCurrentVersion: false`.

With a single version the two coincide; once a second major ships, this keeps
`/docs` on the LTS line while the newest major appears in the dropdown as
`(latest)` without becoming the landing page.

Auto-versioning on release is disabled: versions are cut by hand so a release
can never overwrite a frozen snapshot. To re-enable release auto-versioning
later, un-comment the `release:` trigger in `.github/workflows/docs-version.yml`.

## Deployment vs. versioning

These are independent:

| Event | What happens |
|-------|--------------|
| Merge any docs change to `main` | Deploys immediately — no release needed |
| Publish a release (any kind) | Docs are **not** touched — auto-versioning is disabled; versions are managed by hand |
| Run the `Version Docs` workflow manually (`workflow_dispatch`) | Snapshots `docs/` into the given major's folder and sets its label |

## Common scenarios to keep in mind

**Fixing a typo or updating content**
Edit the file under `docs/`, open a PR, merge. Live after deploy.

**Adding a new page**
Create `docs/<section>/<page>.mdx` **and** register it in `sidebars.ts` —
unregistered pages build but never appear in navigation. This applies to every
future version snapshot too.

**Releasing a patch/minor (e.g. `v1.0.1`, `v1.1.0`)**
Manual: run the `Version Docs` workflow (`workflow_dispatch`) with the version
number. It re-snapshots `docs/` into `version-{major}.x/` and bumps the dropdown
label. Nothing happens automatically on release.

**Releasing a new major whose docs aren't ready yet (e.g. `v2.0.0`)**
Publish the release normally — docs are left untouched (auto-versioning is
disabled). When the docs are ready:
1. Rewrite `docs/` to describe the new major.
2. Trigger the `Version Docs` workflow manually with the version number.

**Releasing a new major whose docs ARE ready**
Trigger the `Version Docs` workflow manually with the version number (e.g.
`2.0.0`). It snapshots `docs/` into `version-{major}.x/` and sets the label.
Then edit `docusaurus.config.ts` if the new major should become the default
(`DEFAULT_VERSION`).

**Maintaining a superseded major (e.g. v1 after v2 ships)**
A superseded major's snapshot is frozen — with auto-versioning disabled, nothing
re-snapshots it. To update it:

- Edit files under `versioned_docs/version-{major}.x/` **directly** (safe once superseded — nothing re-snapshots it).
- If you add a new page, also add it to `versioned_sidebars/version-{major}.x-sidebars.json`.
- Optionally bump its dropdown label in `version-labels.json` by hand.

**Broken links fail CI**
The site builds with `onBrokenLinks: 'throw'`. If CI fails after a docs change,
check for a bad link first. Relative links between pages are preferred over
absolute paths.

### Manually refreshing a snapshot

Two equivalent ways:

**A. Via GitHub Actions (preferred)**
Run the `Version Docs` workflow (`workflow_dispatch`) with the target version
(e.g. `1.1.0`). It snapshots `docs/` into `versioned_docs/version-{major}.x/`,
updates `versions.json` / `version-labels.json`, and pushes (which triggers the
deploy).

**B. Locally**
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
# then set the display label in version-labels.json
```

> The config flip above is needed when `1.x` is your *only* version (removing it
> empties `versions.json`, which `docs:version` can't load while
> `includeCurrentVersion: false`). The GitHub Actions workflow (`A`) does this
> automatically. With two or more majors, you can omit the flip lines.

Committing these changes triggers the deploy automatically.

## White-labeling

For instructions on rebranding this template (colors, fonts, logos, search,
versioning), see [WHITELABEL.md](./WHITELABEL.md).
