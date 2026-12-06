import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import clsx from 'clsx';
import RatingBadge from './RatingBadge';
import ProductLabel from './ProductLabel';
import { localized, resolveLang } from '../data/products';

// Product teaser: the photo (or the label set in type), form and volume, name,
// short description and rating, with "read more" and "where to buy".
//   layout:    'row' (picture beside the text) | 'stacked' (label above the text)
//   labelOnly: show the typeset label even when the product has a photo
function ProductCard({ product, rating, layout = 'row', labelOnly = false, headingLevel = 3 }) {
  const { i18n, t } = useTranslation();
  const lang = resolveLang(i18n.language);

  if (!product) {
    return null;
  }

  const Heading = `h${headingLevel}`;
  const title = localized(product.title, lang);
  const form = product.fullAnnotation?.[lang]?.form;
  const volume = localized(product.characteristics?.dosage, lang);
  const ingredients = product.characteristics?.activeSubstance?.[lang] || [];
  const description = localized(product.shortDescription, lang);
  const image = labelOnly ? null : product.images?.[0];
  const to = `/products/${product.handle}`;

  return (
    <article className={clsx('product-card', `product-card--${layout}`)}>
      <div className={clsx('product-card__media', { 'product-card__media--photo': image })}>
        {image ? (
          <img
            className="product-card__photo"
            src={image}
            alt=""
            loading="lazy"
            width="528"
            height="730"
          />
        ) : (
          <ProductLabel
            product={product}
            items={layout === 'stacked' ? 'composition' : 'substances'}
          />
        )}
      </div>

      <div className="product-card__body">
        {(form || volume) && (
          <ul className="inline-list product-card__meta">
            {form && <li>{form}</li>}
            {volume && <li className="tabular">{volume}</li>}
          </ul>
        )}

        <Heading className="product-card__title">
          <Link to={to}>{title}</Link>
        </Heading>

        {description && <p className="product-card__text">{description}</p>}

        {/* the label already lists the composition */}
        {image && ingredients.length > 0 && (
          <p className="product-card__composition">
            <span className="product-card__composition-label">{t('productCard.composition')}</span>{' '}
            {ingredients.join(', ')}
          </p>
        )}

        <div className="product-card__footer">
          <RatingBadge
            summary={rating}
            variant="card"
          />
          <div className="product-card__actions">
            <Link
              className="btn btn--primary btn--sm"
              to={to}
            >
              {t('productCard.readMore')}
              <span className="sr-only">: {title}</span>
            </Link>
            <Link
              className="btn btn--secondary btn--sm"
              to={`${to}#buy`}
            >
              {t('home.whereToBuy')}
              <span className="sr-only">: {title}</span>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
