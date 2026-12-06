import React from 'react';
import { useTranslation } from 'react-i18next';
import clsx from 'clsx';
import Logo from '../assets/logo.webp';
import { getComposition, localized, resolveLang } from '../data/products';

// "PHYTOSED®" and "PHYTOSED" are the same name
const normalize = (text) => text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');

// The face of the box, set in type: green band, product name in CAPS,
// composition and volume. Stands in for a photograph wherever a product has
// none, and lists every ingredient where the composition is the point.
//   items:      'composition' (the leaflet list with amounts) | 'substances' (herbs only)
//   headingAs:  render the product name as a heading (h2/h3) when the label is content
//   decorative: hide from assistive tech when the same facts are already on the page
function ProductLabel({ product, items = 'substances', headingAs, decorative = false, className }) {
  const { t, i18n } = useTranslation();
  const lang = resolveLang(i18n.language);

  if (!product) {
    return null;
  }

  const brand = product.brandName?.[lang] || {};
  const name = brand.primary || localized(product.title, lang);
  const latin =
    brand.secondary || product.brandName?.en?.secondary || product.brandName?.en?.primary || '';
  const showLatin = latin && normalize(latin) !== normalize(name);
  const form = product.fullAnnotation?.[lang]?.form;
  const volume = localized(product.characteristics?.dosage, lang);
  const list =
    items === 'composition'
      ? getComposition(product, lang)
      : product.characteristics?.activeSubstance?.[lang] || [];
  const Name = headingAs || 'p';

  return (
    <div
      className={clsx('product-label', { 'product-label--long': list.length > 8 }, className)}
      aria-hidden={decorative || undefined}
    >
      <div className="product-label__band" />
      <div className="product-label__body">
        {showLatin && (
          <p
            className="product-label__latin"
            lang="en"
          >
            {latin}
          </p>
        )}
        <Name className="product-label__name">{name}</Name>
        {form && <p className="product-label__form">{form}</p>}

        {list.length > 0 && (
          <>
            <p className="product-label__heading">{t('productCard.composition')}</p>
            <ul className="product-label__list">
              {list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </>
        )}

        <div className="product-label__foot">
          <span className="tabular">{volume}</span>
          <img
            src={Logo}
            alt=""
            width="28"
            height="28"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}

export default ProductLabel;
