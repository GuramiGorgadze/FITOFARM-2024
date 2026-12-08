import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LANGS, OG_LOCALE, SITE_NAME, pageMeta, siteSchema, splitLang } from '../seo/site';

// Keeps the <head> in step with the address: title, description, canonical,
// hreflang alternates, Open Graph / Twitter cards, robots and the site's
// JSON-LD. The build writes the same tags into every page's static HTML
// (scripts/prerender.js); here they are updated in place, never duplicated.

function setMeta(attr, key, content) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (content === null || content === undefined) {
    tag?.remove();
    return;
  }
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!href) {
    link?.remove();
    return;
  }
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = href;
}

// tags that come in sets (alternates, og:locale:alternate) are rebuilt whole
function replaceAll(selector, tags) {
  document.head.querySelectorAll(selector).forEach((el) => el.remove());
  tags.forEach((attrs) => {
    const el = document.createElement(attrs.tag);
    Object.entries(attrs).forEach(([name, value]) => {
      if (name !== 'tag') el.setAttribute(name, value);
    });
    document.head.appendChild(el);
  });
}

function setJsonLd(id, data) {
  let script = document.getElementById(id);
  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = id;
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

function useSeo() {
  const { pathname } = useLocation();
  const { i18n } = useTranslation();

  useEffect(() => {
    const { lang, path } = splitLang(pathname);
    const t = i18n.getFixedT(lang);
    const meta = pageMeta(path, lang, t);

    document.title = meta.title;
    setMeta('name', 'description', meta.description);
    setMeta('name', 'robots', meta.indexable ? null : 'noindex, follow');
    setCanonical(meta.indexable ? meta.url : null);
    replaceAll(
      'link[rel="alternate"][hreflang]',
      meta.alternates.map(({ hreflang, href }) => ({
        tag: 'link',
        rel: 'alternate',
        hreflang,
        href,
      }))
    );

    setMeta('property', 'og:site_name', SITE_NAME);
    setMeta('property', 'og:type', meta.type);
    setMeta('property', 'og:title', meta.title);
    setMeta('property', 'og:description', meta.description);
    setMeta('property', 'og:url', meta.url);
    setMeta('property', 'og:image', meta.image);
    setMeta('property', 'og:image:alt', meta.imageAlt);
    setMeta('property', 'og:locale', OG_LOCALE[lang]);
    replaceAll(
      'meta[property="og:locale:alternate"]',
      LANGS.filter((code) => code !== lang).map((code) => ({
        tag: 'meta',
        property: 'og:locale:alternate',
        content: OG_LOCALE[code],
      }))
    );
    setMeta('name', 'twitter:title', meta.title);
    setMeta('name', 'twitter:description', meta.description);
    setMeta('name', 'twitter:image', meta.image);

    setJsonLd('schema-site', siteSchema(lang, t));
  }, [pathname, i18n]);
}

export default useSeo;
