/*
 * Build-time pre-rendering for SEO.
 * Runs after `vite build`. For every page it renders the React app to HTML and writes
 * dist/<path>/index.html with that page's own <title>, description, canonical URL and social tags,
 * so search engines and link previews see real content without running JavaScript.
 * It also writes dist/sitemap.xml and dist/robots.txt from the same list of pages.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

const vite = await createServer({
  root,
  logLevel: 'error',
  server: { middlewareMode: true },
  appType: 'custom',
});

try {
  const { default: App, SEO } = await vite.ssrLoadModule('/src/App.jsx');
  const React = await import('react');
  const { renderToString } = await import('react-dom/server');

  const pages = [
    '/',
    '/services',
    ...SEO.services.map((s) => `/services/${s}`),
    '/industries',
    ...SEO.industries.map((s) => `/industries/${s}`),
    '/approach',
    '/insights',
    ...SEO.articles.map((s) => `/insights/${s}`),
    '/about',
    '/contact',
    '/privacy',
    '/terms',
  ];

  const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
  const esc = (s) =>
    String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const setAttr = (html, selector, attr, value) => {
    const re = new RegExp(`(<${selector}[^>]*\\s${attr}=")[^"]*(")`);
    if (!re.test(html)) throw new Error(`prerender: tag not found in index.html: ${selector}`);
    return html.replace(re, `$1${esc(value)}$2`);
  };

  for (const page of pages) {
    // Amplify serves pre-rendered pages at /path/ (it 301s /path to /path/), so canonicals use the slash form.
    const url = SEO.site + (page === '/' ? '/' : `${page}/`);
    const title = SEO.title(page);
    const description = SEO.description(page);
    const body = renderToString(React.createElement(App, { ssrPath: page }));

    let html = template.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
    html = setAttr(html, 'meta name="description"', 'content', description);
    html = setAttr(html, 'link rel="canonical"', 'href', url);
    html = setAttr(html, 'meta property="og:url"', 'content', url);
    html = setAttr(html, 'meta property="og:title"', 'content', title);
    html = setAttr(html, 'meta property="og:description"', 'content', description);
    html = setAttr(html, 'meta name="twitter:title"', 'content', title);
    html = setAttr(html, 'meta name="twitter:description"', 'content', description);
    html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);

    const out = page === '/' ? path.join(dist, 'index.html') : path.join(dist, page.slice(1), 'index.html');
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, html);
  }

  const today = new Date().toISOString().slice(0, 10);
  const sitemap =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    pages
      .map((p) => {
        const priority = p === '/' ? '1.0' : p.split('/').length === 2 ? '0.8' : '0.6';
        return `  <url><loc>${SEO.site}${p === '/' ? '/' : `${p}/`}</loc><lastmod>${today}</lastmod><priority>${priority}</priority></url>`;
      })
      .join('\n') +
    '\n</urlset>\n';
  fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
  fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SEO.site}/sitemap.xml\n`);

  console.log(`prerender: wrote ${pages.length} pages, sitemap.xml and robots.txt`);
} finally {
  await vite.close();
}
