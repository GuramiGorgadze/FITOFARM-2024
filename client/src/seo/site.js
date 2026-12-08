// The site's pages, languages and addresses in one place. Shared by the app
// (routing, links and the live <head>) and by scripts/prerender.js, which
// writes a static copy of every page's <head> at build time, so the two can
// never disagree. Plain data only: Node imports this file as it is.
import fitosed from '../data/products/fitosed.js';
import diabetol from '../data/products/diabetol.js';

export const SITE_URL = 'https://fitofarm2024.ge';
export const SITE_NAME = 'FITOFARM-2024';

// Georgian lives at the root, every other language under its own prefix,
// as on seo.ge: /about, /en/about, /ru/about, /de/about.
export const LANGS = ['ka', 'en', 'ru', 'de'];
export const DEFAULT_LANG = 'ka';

export const OG_LOCALE = { ka: 'ka_GE', en: 'en_US', ru: 'ru_RU', de: 'de_DE' };

// `seo` names the page's strings in the locale files (seo.<key>.title and
// seo.<key>.description); product pages take theirs from the product data.
export const PAGES = [
  { path: '/', seo: 'home', priority: '1.0', changefreq: 'weekly' },
  { path: '/about', seo: 'about', priority: '0.8' },
  { path: '/products', seo: 'products', priority: '0.9', changefreq: 'weekly' },
  { path: `/products/${fitosed.handle}`, product: fitosed, priority: '0.9' },
  { path: `/products/${diabetol.handle}`, product: diabetol, priority: '0.9' },
  { path: '/ratings', seo: 'ratings', priority: '0.7', changefreq: 'weekly' },
  { path: '/contact', seo: 'contact', priority: '0.7' },
  { path: '/privacy-policy', seo: 'privacy', priority: '0.3', changefreq: 'yearly' },
  { path: '/terms', seo: 'terms', priority: '0.3', changefreq: 'yearly' },
  { path: '/login', seo: 'login', noindex: true },
  { path: '/admin', seo: 'admin', noindex: true },
];

// '/en/about' -> { lang: 'en', path: '/about' }; '/about' -> { lang: 'ka', … }
export function splitLang(pathname = '/') {
  const match = /^\/([a-z]{2})(?=\/|$)/.exec(pathname);
  if (match && match[1] !== DEFAULT_LANG && LANGS.includes(match[1])) {
    return { lang: match[1], path: pathname.slice(3) || '/' };
  }
  return { lang: DEFAULT_LANG, path: pathname || '/' };
}

// '/about' in 'en' -> '/en/about'; '/' in 'en' -> '/en'; Georgian stays as is.
export function localizePath(path = '/', lang = DEFAULT_LANG) {
  if (lang === DEFAULT_LANG || !LANGS.includes(lang)) return path;
  return path === '/' ? `/${lang}` : `/${lang}${path}`;
}

// Same for a full link: query and #anchor are kept.
export function localizeHref(href, lang) {
  if (typeof href !== 'string' || !href.startsWith('/')) return href;
  const [, pathname, rest] = /^([^?#]*)(.*)$/.exec(href);
  return `${localizePath(pathname || '/', lang)}${rest}`;
}

export const absoluteUrl = (path) => `${SITE_URL}${path}`;

// meta descriptions read best under ~160 characters: cut at a word
function clip(text = '', max = 160) {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const space = clean.lastIndexOf(' ', max - 1);
  const cut = clean.slice(0, space > max / 2 ? space : max - 1);
  return `${cut.replace(/[\s,.;:—-]+$/, '')}…`;
}

export const findPage = (path) => PAGES.find((page) => page.path === path);

export const ogImage = (lang) => `${SITE_URL}/og/fitofarm-${lang}.jpg`;

// Everything the <head> says about one page in one language. `t` is a
// translator bound to `lang` (i18next's getFixedT, or the build script's own).
export function pageMeta(path, lang, t) {
  const page = findPage(path);
  const brand = t('seo.productSingle');
  let title;
  let description;

  if (page?.product) {
    const { product } = page;
    title = `${product.title[lang] || product.title[DEFAULT_LANG]} — ${brand}`;
    description = clip(product.shortDescription?.[lang]) || t('seo.default.description');
  } else if (page) {
    title = t(`seo.${page.seo}.title`);
    description = t(`seo.${page.seo}.description`);
  } else {
    title = `${t('notFound.title')} — ${brand}`;
    description = t('seo.default.description');
  }

  const indexable = Boolean(page) && !page.noindex;
  const alternates = indexable
    ? [
        ...LANGS.map((code) => ({ hreflang: code, href: absoluteUrl(localizePath(path, code)) })),
        { hreflang: 'x-default', href: absoluteUrl(path) },
      ]
    : [];

  return {
    page,
    lang,
    title,
    description,
    indexable,
    url: absoluteUrl(localizePath(path, lang)),
    alternates,
    image: ogImage(lang),
    imageAlt: `${t('nav.title')}-2024 — ${t('nav.slogan')}`,
    type: page?.product ? 'product' : 'website',
  };
}

// "Georgia, 142 Akaki Tsereteli Ave, Tbilisi 0162" -> schema.org parts
function postalAddress(line) {
  const parts = line.split(/,\s*/);
  const [, locality = '', postalCode = ''] = /^(.*?)\s*(\d{4})?$/.exec(parts.at(-1)) || [];
  return {
    '@type': 'PostalAddress',
    streetAddress: parts.slice(1, -1).join(', '),
    addressLocality: locality,
    postalCode: postalCode || undefined,
    addressCountry: 'GE',
  };
}

// Organization and WebSite, on every page.
export function siteSchema(lang, t) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        legalName: fitosed.characteristics.manufacturer[lang],
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/icons/icon-512.png`,
        email: t('info.email'),
        telephone: t('info.phone1').replace(/\s/g, ''),
        address: postalAddress(t('info.office1Address')),
        contactPoint: [t('info.phone1'), t('info.phone2')].map((phone) => ({
          '@type': 'ContactPoint',
          telephone: phone.replace(/\s/g, ''),
          contactType: 'customer service',
        })),
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: SITE_NAME,
        alternateName: t('nav.title'),
        url: absoluteUrl(localizePath('/', lang)),
        inLanguage: lang,
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
    ],
  };
}
