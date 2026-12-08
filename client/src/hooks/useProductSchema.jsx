import { useEffect } from 'react';
import { SITE_URL, absoluteUrl, localizePath } from '../seo/site';

const SCHEMA_ID = 'schema-product';

function setJsonLd(data) {
  let script = document.getElementById(SCHEMA_ID);
  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = SCHEMA_ID;
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

function removeJsonLd() {
  document.getElementById(SCHEMA_ID)?.remove();
}

// schema.org Product for a product page, with its rating once there is one.
function useProductSchema(product, lang, rating) {
  useEffect(() => {
    const name = product?.title?.[lang];
    if (!name) return undefined;

    const brand = product.brandName?.[lang]?.primary;

    setJsonLd({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name,
      description: product.shortDescription?.[lang],
      url: absoluteUrl(localizePath(`/products/${product.handle}`, lang)),
      image: product.images?.length ? product.images : undefined,
      brand: brand ? { '@type': 'Brand', name: brand } : undefined,
      manufacturer: { '@id': `${SITE_URL}/#organization` },
      countryOfOrigin: 'GE',
      aggregateRating:
        rating?.count > 0
          ? {
              '@type': 'AggregateRating',
              ratingValue: Number(rating.average.toFixed(1)),
              reviewCount: rating.count,
              bestRating: 5,
              worstRating: 1,
            }
          : undefined,
    });

    return () => removeJsonLd();
  }, [product, lang, rating?.average, rating?.count]);
}

export default useProductSchema;
