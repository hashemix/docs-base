import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import CodeBlock from '@theme/CodeBlock';

const features = [
  {
    title: 'White-label',
    emoji: '🎨',
    description: 'Rebrand the entire site from a single SITE_CONFIG object and a handful of CSS variables.',
  },
  {
    title: 'Versioned docs',
    emoji: '🗂️',
    description: 'LTS-default + latest model with rolling per-major snapshots and a version dropdown.',
  },
  {
    title: 'Local search',
    emoji: '🔍',
    description: 'Full-text search out of the box — no Algolia account required.',
  },
  {
    title: 'Dark mode',
    emoji: '🌙',
    description: 'Fully themed light and dark palettes, driven by CSS variables.',
  },
  {
    title: 'Rich components',
    emoji: '🧩',
    description: 'Admonitions, code tabs, card grids, and diff highlighting ready to use.',
  },
  {
    title: 'Open & free',
    emoji: '🦀',
    description: 'Fork it, own it, ship it. No vendor lock-in.',
  },
];

function Feature({ emoji, title, description }: { emoji: string; title: string; description: string }) {
  return (
    <Link className="col col--4 margin-bottom--lg" to="/docs/getting-started/overview">
      <div className="card" style={{ height: '100%' }}>
        <div className="card__body">
          <div style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>{emoji}</div>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.5rem' }}>{title}</h3>
          <p style={{ fontSize: '0.8125rem', color: 'var(--content-secondary-color)', lineHeight: 1.6 }}>{description}</p>
        </div>
      </div>
    </Link>
  );
}

export default function Home() {
  return (
    <Layout title="MyDocs" description="Beautiful, white-label documentation for your project.">
      {/* Hero */}
      <header className="hero">
        <div className="container">
          <img src="img/logo.svg" width={148} style={{ borderRadius: '0.75rem' }} alt="MyDocs logo" />
          <h1 className="hero__title" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
            MyDocs
          </h1>
          <p className="hero__subtitle" style={{ fontSize: '1.125rem', maxWidth: '640px' }}>
            Beautiful, white-label documentation for your project.
            Fork it, rebrand it, and ship docs your users will love.
          </p>
          <div className="hero__buttons">
            <Link className="button button--primary" to="/docs/getting-started/installation">
              Get Started →
            </Link>
            <Link className="button button--secondary" to="/docs/getting-started/overview">
              Learn More
            </Link>
          </div>
        </div>
      </header>

      {/* Features */}
      <main style={{ padding: '64px 0' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', fontSize: '1.5rem', fontWeight: 700, marginBottom: '3rem' }}>
            Everything you need for documentation
          </h2>
          <div className="row">
            {features.map((props, idx) => (
              <Feature key={idx} {...props} />
            ))}
          </div>
        </div>
      </main>

      {/* Quickstart snippet */}
      <div style={{ background: 'var(--ifm-background-surface-color)', padding: '64px 0' }}>
        <div className="container" style={{ maxWidth: '720px' }}>
          <h2 style={{ textAlign: 'center', fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>
            Get started in 3 commands
          </h2>
          <CodeBlock language="bash">
{`# 1. Install dependencies
pnpm install

# 2. Run the dev server
pnpm start

# 3. Snapshot a version when you're ready to release
pnpm docusaurus docs:version 1.x`}
          </CodeBlock>
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Link className="button button--primary" to="/docs/getting-started/installation">
              Read the installation guide →
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
