import React, { useEffect } from 'react';
import { useHistory } from '@docusaurus/router';

/**
 * Landing page — redirects to the docs overview.
 * 
 * To create a proper marketing landing page instead, 
 * replace this file with your own React page.
 * See: https://docusaurus.io/docs/creating-pages
 */
export default function Home(): React.ReactElement {
  const history = useHistory();

  useEffect(() => {
    history.replace('/docs/getting-started/overview');
  }, [history]);

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      fontFamily: 'var(--ifm-font-family-base)',
    }}>
      <p style={{ color: 'var(--ifm-color-secondary)', fontSize: '0.875rem' }}>
        Loading docs…
      </p>
    </div>
  );
}
