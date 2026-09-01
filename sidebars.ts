import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  mainSidebar: [
    // ─── GET STARTED ───────────────────────────────────────────────────────
    {
      type: 'category',
      label: '📦 Get Started',
      collapsible: false,
      className: 'sidebar-section-title',
      items: [
        'getting-started/overview',
        'getting-started/installation',
        'getting-started/usage',
        'getting-started/faq',
      ],
    },
    // ─── COMPONENTS ─────────────────────────────────────────────────────────
    {
      type: 'category',
      label: '🧩 Components',
      collapsible: true,
      collapsed: false,
      items: [
        'components/overview',
        {
          type: 'category',
          label: 'Inputs',
          items: [
            'components/inputs/button',
            'components/inputs/text-field',
          ],
        },
        {
          type: 'category',
          label: 'Display',
          items: [
            'components/display/card',
            'components/display/table',
          ],
        },
      ],
    },
    // ─── CUSTOMIZATION ──────────────────────────────────────────────────────
    {
      type: 'category',
      label: '🎨 Customization',
      collapsible: true,
      collapsed: true,
      items: [
        'customization/overview',
        'customization/theming',
        'customization/dark-mode',
      ],
    },
    // ─── HOW-TO GUIDES ──────────────────────────────────────────────────────
    {
      type: 'category',
      label: '📘 How-to guides',
      collapsible: true,
      collapsed: true,
      items: [
        'how-to-guides/overview',
        'how-to-guides/custom-theme',
        'how-to-guides/deployment',
      ],
    },
    // ─── MIGRATION ──────────────────────────────────────────────────────────
    {
      type: 'category',
      label: '🔄 Migration',
      collapsible: true,
      collapsed: true,
      items: [
        'migration/overview',
        'migration/changelog',
      ],
    },
    // ─── API REFERENCE ─────────────────────────────────────────────────────
    {
      type: 'category',
      label: '📖 API Reference',
      collapsible: true,
      collapsed: true,
      items: [
        'api-reference/overview',
        'api-reference/configuration',
        'api-reference/cli',
      ],
    },
    // ─── CONTRIBUTING ──────────────────────────────────────────────────────
    {
      type: 'doc',
      id: 'contributing',
      label: '🤝 Contributing',
    },
  ],
};

export default sidebars;
