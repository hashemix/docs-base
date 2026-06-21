---
id: overview
title: Customization Overview
description: Learn how to customize and rebrand MyDocs.
sidebar_position: 1
---

# Customization

MyDocs is designed to be white-label from the ground up. All visual decisions are expressed as CSS variables, so you can rebrand with minimal effort.

## Where to start

All theming lives in one file: [`src/css/custom.css`](https://github.com/your-org/your-repo/blob/main/MyDocs/src/css/custom.css).

The file is organized into sections:

1. **`:root` block** — light mode colors, fonts, spacing
2. **`[data-theme='dark']` block** — dark mode overrides
3. **Component-specific styles** — navbar, sidebar, code blocks, etc.

See [Theming](/docs/customization/theming) for a full walkthrough.
