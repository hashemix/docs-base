import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// ─── WHITE-LABEL CONFIGURATION ───────────────────────────────────────────────
// Change these values when forking for a new project
const SITE_CONFIG = {
  title: 'MyDocs',
  tagline: 'Beautiful, white-label documentation for your project.',
  url: 'https://your-site.example.com',       // ← update with your URL
  baseUrl: '/',
  organizationName: 'your-org',              // ← GitHub org / username
  projectName: 'your-repo',                  // ← GitHub repo name
  githubUrl: 'https://github.com/your-org/your-repo', // ← GitHub repo URL
  editUrlBase: 'https://github.com/your-org/your-repo/tree/main/', // ← for "Edit this page"
  currentVersion: '1.0.0',                   // ← bump when releasing
};
// ─────────────────────────────────────────────────────────────────────────────

const config: Config = {
  title: SITE_CONFIG.title,
  tagline: SITE_CONFIG.tagline,
  favicon: 'img/favicon.svg',

  future: {
    v4: true,
  },

  url: SITE_CONFIG.url,
  baseUrl: SITE_CONFIG.baseUrl,

  organizationName: SITE_CONFIG.organizationName,
  projectName: SITE_CONFIG.projectName,

  onBrokenLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  // ─── ANNOUNCEMENT BAR ───────────────────────────────────────────────────────
  // Uncomment the announcementBar block below to show a top banner.
  // customFields: {},
  // ────────────────────────────────────────────────────────────────────────────

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: SITE_CONFIG.editUrlBase,
          // Versioning
          lastVersion: 'current',
          versions: {
            current: {
              label: `${SITE_CONFIG.currentVersion} (Next)`,
              path: 'next',
              badge: true,
            },
          },
          showLastUpdateAuthor: false,
          showLastUpdateTime: false,
          // Table of contents
          remarkPlugins: [],
          rehypePlugins: [],
        },
        blog: false, // disable blog — enable if needed
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    // ─── LOCAL SEARCH ─────────────────────────────────────────────────────────
    // Switch to Algolia DocSearch for production — see WHITELABEL.md
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      {
        hashed: true,
        language: ['en'],
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
        searchBarPosition: 'right',
        docsRouteBasePath: '/docs',
        indexBlog: false,
      },
    ],
  ],

  themeConfig: {
    // ─── ANNOUNCEMENT BAR ───────────────────────────────────────────────────
    // Uncomment to enable:
    // announcementBar: {
    //   id: 'announcement-v1',
    //   content: '🚀 <strong>v1.0.0 is out!</strong> &nbsp; <a href="/docs/migration">See what\'s new →</a>',
    //   backgroundColor: 'var(--ifm-color-primary)',
    //   textColor: '#ffffff',
    //   isCloseable: true,
    // },
    // ────────────────────────────────────────────────────────────────────────

    image: 'img/social-card.png',

    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },

    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },

    navbar: {
      hideOnScroll: false,
      logo: {
        alt: `${SITE_CONFIG.title} Logo`,
        src: 'img/logo.svg',
        srcDark: 'img/logo-dark.svg',
        href: '/docs/getting-started/overview',
        target: '_self',
      },
      items: [
        // ── Left side ──
        {
          type: 'docSidebar',
          sidebarId: 'mainSidebar',
          position: 'left',
          label: 'Docs',
        },
        // ── Version dropdown ──
        {
          type: 'docsVersionDropdown',
          position: 'left',
          dropdownActiveClassDisabled: true,
        },
        // ── Right side ──
        {
          href: SITE_CONFIG.githubUrl,
          position: 'right',
          className: 'navbar-github-link',
          'aria-label': 'GitHub repository',
        },
      ],
    },

    footer: {
      style: 'light',
      links: [
        {
          label: 'Docs',
          to: '/docs/getting-started/overview',
        },
        {
          label: 'GitHub',
          href: SITE_CONFIG.githubUrl,
        },
        {
          label: 'Changelog',
          to: '/docs/migration/changelog',
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} ${SITE_CONFIG.title}. Built with Docusaurus.`,
    },

    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.vsDark,
      additionalLanguages: [
        'bash',
        'json',
        'typescript',
        'tsx',
        'jsx',
        'css',
        'scss',
        'yaml',
        'markdown',
      ],
    },

    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 3,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
