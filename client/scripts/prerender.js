// Runs after `vite build` (npm "postbuild"). The app is a single page, but
// crawlers and link previews (Facebook, Telegram, Slack…) read the HTML
// before any script runs. So every page gets its own copy of index.html, in
// every language, with that page's <head> already filled in:
//
//   dist/index.html, dist/about/index.html, dist/en/index.html,
//   dist/en/about/index.html, … dist/404.html
//
// plus sitemap.xml (with hreflang alternates) and robots.txt. The tags come
// from src/seo/site.js, the same module the app uses to update the <head>
// while the reader navigates, so the static and live versions match.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  LANGS,
  DEFAULT_LANG,
  OG_LOCALE,
  PAGES,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  localizePath,
  pageMeta,
  siteSchema,
} from '../src/seo/site.js';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dist = path.join(root, 'dist');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

const HEAD_BLOCK = /<!-- head:start -->[\s\S]*?<!-- head:end -->/;
if (!HEAD_BLOCK.test(template)) {
  throw new Error('prerender: index.html has no <!-- head:start --> … <!-- head:end --> block');
}

const locales = Object.fromEntries(
  LANGS.map((lang) => [
    lang,
    JSON.parse(fs.readFileSync(path.join(root, 'src/language/locales', `${lang}.json`), 'utf8')),
  ])
);

// a tiny i18next stand-in: nested keys, Georgian as the fallback
const translator = (lang) => (key) => {
  const find = (dict) => key.split('.').reduce((node, part) => node?.[part], dict);
  const value = find(locales[lang]) ?? find(locales[DEFAULT_LANG]);
  return typeof value === 'string' ? value : key;
};

const escape = (value) =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const meta = (attr, key, content) => `<meta ${attr}="${key}" content="${escape(content)}" />`;

function headTags(meta_) {
  const { lang, title, description, indexable, url, alternates, image, imageAlt, type } = meta_;
  const t = translator(lang);
  const tags = [`<title>${escape(title)}</title>`, meta('name', 'description', description)];

  // Russian pages need the Cyrillic cuts from the first paint
  if (lang === 'ru') {
    ['OnestCyrillic-Text', 'OnestCyrillic-Black'].forEach((file) =>
      tags.push(
        `<link rel="preload" href="/fonts/${file}.woff2" as="font" type="font/woff2" crossorigin />`
      )
    );
  }

  if (indexable) {
    tags.push(`<link rel="canonical" href="${escape(url)}" />`);
    alternates.forEach(({ hreflang, href }) =>
      tags.push(`<link rel="alternate" hreflang="${hreflang}" href="${escape(href)}" />`)
    );
  } else {
    tags.push(meta('name', 'robots', 'noindex, follow'));
  }

  tags.push(
    meta('property', 'og:site_name', SITE_NAME),
    meta('property', 'og:type', type),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:url', url),
    meta('property', 'og:image', image),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', imageAlt),
    meta('property', 'og:locale', OG_LOCALE[lang]),
    ...LANGS.filter((code) => code !== lang).map((code) =>
      meta('property', 'og:locale:alternate', OG_LOCALE[code])
    ),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', title),
    meta('name', 'twitter:description', description),
    meta('name', 'twitter:image', image),
    // "<" is escaped so the JSON can never close the script element
    `<script type="application/ld+json" id="schema-site">${JSON.stringify(
      siteSchema(lang, t)
    ).replace(/</g, '\\u003c')}</script>`
  );

  return `<!-- head:start -->\n    ${tags.join('\n    ')}\n    <!-- head:end -->`;
}

function render(pagePath, lang) {
  const info = pageMeta(pagePath, lang, translator(lang));
  return template
    .replace(/<html lang="[^"]*"/, `<html lang="${lang}"`)
    .replace(HEAD_BLOCK, headTags(info));
}

function write(file, html) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

let count = 0;
for (const page of PAGES) {
  for (const lang of LANGS) {
    const url = localizePath(page.path, lang);
    write(path.join(dist, url, 'index.html'), render(page.path, lang));
    count += 1;
  }
}

// unknown addresses: the server answers 404 with this page, the app then
// shows its "page not found" view in the address's language
write(path.join(dist, '404.html'), render('/404', DEFAULT_LANG));

// sitemap: every indexable page once per language, each listing the others
const urlEntries = PAGES.filter((page) => !page.noindex).flatMap((page) =>
  LANGS.map((lang) => {
    const links = [...LANGS, 'x-default']
      .map((code) => {
        const href = absoluteUrl(
          localizePath(page.path, code === 'x-default' ? DEFAULT_LANG : code)
        );
        return `    <xhtml:link rel="alternate" hreflang="${code}" href="${href}" />`;
      })
      .join('\n');
    return [
      '  <url>',
      `    <loc>${absoluteUrl(localizePath(page.path, lang))}</loc>`,
      links,
      page.changefreq ? `    <changefreq>${page.changefreq}</changefreq>` : '',
      page.priority ? `    <priority>${page.priority}</priority>` : '',
      '  </url>',
    ]
      .filter(Boolean)
      .join('\n');
  })
);

fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlEntries.join('\n')}
</urlset>
`
);

const privatePaths = PAGES.filter((page) => page.noindex).flatMap((page) =>
  LANGS.map((lang) => localizePath(page.path, lang))
);

fs.writeFileSync(
  path.join(dist, 'robots.txt'),
  `User-agent: *
Allow: /
${privatePaths.map((p) => `Disallow: ${p}`).join('\n')}

Sitemap: ${SITE_URL}/sitemap.xml
`
);

// eslint-disable-next-line no-console
console.log(
  `prerender: ${count} pages + 404.html, sitemap.xml (${urlEntries.length} URLs), robots.txt`
);
