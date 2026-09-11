/**
 * Docusaurus plugin that wires Tailwind CSS v4 into Docusaurus' PostCSS pipeline.
 *
 * Tailwind v4 ships as a PostCSS plugin (`@tailwindcss/postcss`). Docusaurus
 * exposes a `configurePostCss` lifecycle — we push the plugin there so the
 * `@import "tailwindcss"` in `src/css/tailwind.css` gets compiled.
 */
module.exports = function tailwindPlugin() {
  return {
    name: 'tailwind-plugin',
    configurePostCss(postcssOptions) {
      postcssOptions.plugins.push(require('@tailwindcss/postcss'));
      return postcssOptions;
    },
  };
};
