// Configuración de Eleventy: la web se escribe en src/ y se genera en _site/
module.exports = function (eleventyConfig) {
  eleventyConfig.addGlobalData('layout', 'layouts/base.njk');
  eleventyConfig.addPassthroughCopy({ 'src/assets': 'assets' });
  eleventyConfig.addPassthroughCopy({ 'src/favicon.ico': 'favicon.ico' });
  eleventyConfig.addPassthroughCopy({ 'src/_headers': '_headers' });

  // URL absoluta a partir de una ruta del sitio
  eleventyConfig.addFilter('absUrl', (p, base) => new URL(p || '/', base).href);
  // JSON seguro para incrustar en <script type="application/ld+json">
  eleventyConfig.addFilter('jsonld', (obj) => JSON.stringify(obj, null, 2).replace(/</g, '\\u003c'));
  eleventyConfig.addFilter('pad', (n, len = 3) => String(n).padStart(len, '0'));
  eleventyConfig.addFilter('isoDate', (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter('where', (arr, key, val) => (arr || []).filter((x) => x[key] === val));

  return {
    dir: { input: 'src', output: '_site', includes: '_includes', data: '_data' },
    templateFormats: ['njk', 'md', 'html'],
    htmlTemplateEngine: 'njk',
    markdownTemplateEngine: 'njk',
  };
};
