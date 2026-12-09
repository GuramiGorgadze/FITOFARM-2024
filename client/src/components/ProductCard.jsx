import React from 'react';
import LangLink from './LangLink';
import { useTranslation } from 'react-i18next';
import RatingBadge from './RatingBadge';
import ProductLabel from './ProductLabel';
import { localized, resolveLang } from '../data/products';

// Product teaser, as on the first website: photo, name, volume and rating on a
// white card with a hard shadow, and a "read more" pill. The whole card is the
// link (the name is the link text; the pill only repeats it visually). A
// product without a photo shows its label set in type instead.
function ProductCard({ product, rating, headingLevel = 3 }) {
  const { i18n, t } = useTranslation();
  const lang = resolveLang(i18n.language);

  if (!product) {
    return null;
  }

  const Heading = `h${headingLevel}`;
  const title = localized(product.title, lang);
  const volume = localized(product.characteristics?.dosage, lang);
  const image = product.images?.[0];

  return (
    <article
      className="product-card"
      data-reveal="card"
    >
      <div className="product-card__media">
        <div className="product-card__frame">
          {image ? (
            <img
              src={image}
              alt=""
              loading="lazy"
              width="528"
              height="730"
            />
          ) : (
            <ProductLabel
              product={product}
              decorative
            />
          )}
        </div>
      </div>

      <div className="product-card__body">
        <Heading className="product-card__title">
          <LangLink
            className="product-card__link"
            to={`/products/${product.handle}`}
          >
            {title}
          </LangLink>
        </Heading>
        {volume && <p className="product-card__volume tabular">{volume}</p>}
        <RatingBadge
          summary={rating}
          variant="card"
        />
        <span
          className="btn btn--sm product-card__more"
          aria-hidden="true"
        >
          {t('productCard.readMore')}
          <i className="bi bi-arrow-right" />
        </span>
      </div>
    </article>
  );
}

export default ProductCard;
