# SJDS & Co. — website

Marketing website for SJDS & Co., Chartered Accountants (Ahmedabad). Rebuilt as a standalone Vite + React project
that matches the reference site page for page.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173 (or the next free port)
npm run build      # production build in dist/
npm run preview    # serve the production build
```

Requires Node 18+.

## Stack

| | |
|---|---|
| Framework | React 18.3.1 + Vite 5 |
| Styling | Tailwind CSS 3.4 + the site's own typography system in `src/index.css` (`typo-*` classes) |
| Icons | lucide-react 0.468.0 |
| Fonts | Newsreader (headings) and Plus Jakarta Sans (body), from Google Fonts in `index.html` |
| Routing | Built-in lightweight router (History API) in `src/App.jsx`; every route is client-side |

## Pages

`/`, `/services` (+ 7 service pages), `/industries` (+ 5 industry pages, `/sectors` alias), `/approach`,
`/insights` (+ 6 articles), `/about`, `/contact`, `/privacy`, `/terms`, and a 404 page.

The contact form opens the visitor's email client (`mailto:info@sjdsandco.com`); there is no backend.

## Project layout

```
index.html          page shell, SEO/OpenGraph meta, Google Fonts
public/images/      hero, capability and sector photos
src/main.jsx        React entry
src/App.jsx         all pages, components, data and routing
src/index.css       Tailwind + typography system + base styles
```

## Deploying

Any static host works. For single-page routing, serve `index.html` for unknown paths
(Cloudflare Pages does this automatically; on Netlify add `/* /index.html 200` to `public/_redirects`).

## Parity with the reference site

Verified against the reference in Chrome:

- **Page content:** all 29 routes have identical text, element structure, CSS classes and page titles.
- **Styling:** computed styles (colours, fonts, spacing, borders, shadows, filters, transitions) are identical on the 10 main pages.
- **Interactions:** all hover and focus rules used by the site match.
