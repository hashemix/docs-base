---
id: usage
title: Usage
description: Learn the basics of writing documentation with MDX.
sidebar_position: 3
---

# Usage

MyDocs uses [MDX](https://mdxjs.com/) — Markdown with JSX. If you know Markdown, you already know 95% of what you need.

## Writing your first page

Create a new `.md` or `.mdx` file anywhere under `docs/`:

```markdown title="docs/my-feature/overview.md"
---
id: overview
title: My Feature — Overview
description: What my feature does and why it exists.
sidebar_position: 1
---

# My Feature — Overview

Describe your feature here...
```

Docusaurus automatically picks up the file and adds it to the sidebar.

## Frontmatter fields

Every doc page supports these frontmatter fields:

| Field | Type | Description |
|---|---|---|
| `id` | `string` | Unique page ID (used in sidebar config) |
| `title` | `string` | Page title shown in `<title>` and `<h1>` |
| `description` | `string` | Meta description for SEO |
| `sidebar_position` | `number` | Order within the sidebar category |
| `slug` | `string` | Custom URL path |
| `hide_table_of_contents` | `boolean` | Hide the right TOC panel |
| `last_update` | `object` | `{ date, author }` — override the last-updated info |

## Using MDX components

Since files are `.mdx`, you can use JSX components:

```mdx
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

<Tabs>
  <TabItem value="npm" label="npm" default>
    `npm install my-package`
  </TabItem>
  <TabItem value="yarn" label="yarn">
    `yarn add my-package`
  </TabItem>
</Tabs>
```

## Admonitions

Use admonitions to call out important information:

:::note
Background information or helpful context.
:::

:::tip
A useful trick or best practice.
:::

:::warning
Something the reader should be aware of.
:::

:::danger
A breaking change or destructive action.
:::

## Code blocks

Fenced code blocks support syntax highlighting and a title:

````markdown
```typescript title="src/index.ts"
export function greet(name: string): string {
  return `Hello, ${name}!`;
}
```
````

## Card grids

Use the built-in card grid to create visual navigation sections:

```mdx
<div className="card-grid">
  <a className="card" href="/docs/some-page">
    <div className="card__icon">🚀</div>
    <div className="card__title">Card Title</div>
    <div className="card__description">Card description here.</div>
  </a>
</div>
```
