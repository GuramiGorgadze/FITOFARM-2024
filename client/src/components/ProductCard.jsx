import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import clsx from 'clsx';
import RatingBadge from './RatingBadge';
import { Botanical, Bottle } from './art';
import { getPresentation, resolveLang } from '../data/products';

// Product teaser: the bottle (or photo) on a tinted arch with its herbs, then
// name, short description, ingredients and rating. The title link stretches
// over the whole card, so the card is one big click target with a short name.
//   illustrated: always draw the bottle, even if the product has a photo
function ProductCard({ product, rating, illustrated = false, headingLevel = 3 }) {
  const { i18n, t } = useTranslation();
  const lang = resolveLang(i18n.language);

  if (!product) return null;

  const Heading = `h${headingLevel}`;
  const title = product.title?.[lang] || product.title?.ka || '';
  const brand = product.brandName?.[lang]?.primary || title;
  const size = product.characteristics?.dosage?.[lang] || '';
  const ingredients = product.characteristics?.activeSubstance?.[lang] || [];
  const description = product.shortDescription?.[lang] || '';
  const image = illustrated ? null : product.images?.[0];
  const { plants, tone } = getPresentation(product.handle);

  return (
    <article className={clsx('product-card', `product-card--${tone}`)}>
      <div
        className="product-card__visual"
        aria-hidden="true"
      >
        <div className="product-card__arch">
          {plants.slice(0, 2).map((plant, i) => (
            <Botanical
              key={plant}
              name={plant}
              className={clsx(
                'product-card__plant',
                `product-card__plant--${i ? 'right' : 'left'}`
              )}
            />
          ))}
        </div>
        {image ? (
          <img
            className="product-card__photo"
            src={image}
            alt=""
            loading="lazy"
            width="400"
            height="500"
          />
        ) : (
          <Bottle
            className="product-card__bottle"
            name={brand}
            volume={size.split(',')[0]}
          />
        )}
      </div>

      <div className="product-card__body">
        {size && <p className="product-card__size">{size}</p>}
        <Heading className="product-card__title">
          <Link
            className="product-card__link"
            to={`/products/${product.handle}`}
          >
            {title}
          </Link>
        </Heading>
        {description && <p className="product-card__text">{description}</p>}

        {ingredients.length > 0 && (
          <ul className="chips product-card__chips">
            {ingredients.map((item) => (
              <li
                className="chip"
                key={item}
              >
                {item}
              </li>
            ))}
          </ul>
        )}

        <div className="product-card__footer">
          <RatingBadge
            summary={rating}
            variant="card"
          />
          <span
            className="product-card__more"
            aria-hidden="true"
          >
            {t('productCard.readMore')}
            <i className="bi bi-arrow-right" />
          </span>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
