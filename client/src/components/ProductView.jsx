import React from 'react';
import { useTranslation } from 'react-i18next';
import ProductAnnotation from './ProductAnnotation';
import ProductLabel from './ProductLabel';
import Disclaimer from './Disclaimer';
import RatingBadge from './RatingBadge';
import RatingsPanel from './RatingsPanel';
import useProductSchema from '../hooks/useProductSchema';
import useProductRatingSummary from '../hooks/useProductRatingSummary';
import { SPEC_ROWS, getPurchase, localized, resolveLang } from '../data/products';

// Full product page, shared by the static product routes and products that
// come from the API, laid out as on the first website: the photo (or the
// label set in type) beside the name, rating, characteristics, short
// description and where to buy; then the leaflet, the notice and ratings.
function ProductView({ product }) {
  const { t, i18n } = useTranslation();
  const lang = resolveLang(i18n.language);
  const handle = product?.handle;

  const [ratingSummary, refreshRatingSummary] = useProductRatingSummary(handle);
  useProductSchema(product, lang, ratingSummary);

  if (!product) {
    return null;
  }

  const { brandName, characteristics = {}, fullAnnotation = {}, images = [] } = product;
  const title = localized(product.title, lang);
  const description = localized(product.shortDescription, lang);
  const brand = brandName?.[lang] || {};
  const image = images[0];
  const purchase = getPurchase(handle);
  const buyHere = t('productSingle.buyHere').replace(/[:：]\s*$/, '');

  const annotation = fullAnnotation[lang];
  const annotationData = annotation?.sections
    ? {
        name: brand.primary,
        nameLatin: brand.secondary,
        category: annotation.category,
        form: annotation.form,
        lead: annotation.lead,
        sections: annotation.sections,
      }
    : null;

  const officeLink = purchase.type === 'office' && (
    <a
      href={purchase.office.mapUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      {t(purchase.office.addressKey)}
      <span className="sr-only"> {t('productSingle.opensInNewTab')}</span>
    </a>
  );

  const specs = SPEC_ROWS.map(({ key, label }) => {
    if (key === 'status' && officeLink) {
      return {
        key,
        label: label[lang],
        value: (
          <>
            {t('productSingle.buyAt')} {officeLink}
          </>
        ),
      };
    }
    return { key, label: label[lang], value: localized(characteristics[key], lang) };
  }).filter((row) => row.value);

  return (
    <article className="product-page">
      <section className="product-hero is-ground">
        <div className="product-hero__grid container">
          <div
            className="product-hero__media"
            {...(!image && { 'data-reveal': 'card' })}
          >
            {image ? (
              <div
                className="media-frame"
                data-reveal="photo"
              >
                <img
                  src={image}
                  alt={title}
                  width="528"
                  height="730"
                  fetchPriority="high"
                />
              </div>
            ) : (
              <ProductLabel
                product={product}
                decorative
              />
            )}
          </div>

          <div className="product-hero__info">
            <h1
              className="product-hero__title title-xl"
              data-reveal
            >
              {title}
            </h1>
            <span
              className="gold-bar"
              aria-hidden="true"
              data-reveal="line"
            />
            <RatingBadge
              summary={ratingSummary}
              href="#ratings"
              variant="product"
              data-reveal
            />

            {specs.length > 0 && (
              <>
                <h2
                  className="eyebrow product-hero__label"
                  data-reveal
                >
                  {t('productSingle.characteristics')}
                </h2>
                <table
                  className="spec-table"
                  data-reveal
                >
                  <tbody>
                    {specs.map(({ key, label, value }) => (
                      <tr
                        key={key}
                        className={key === 'status' ? 'is-key' : undefined}
                      >
                        <th scope="row">{label}</th>
                        <td>{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            )}

            {description && (
              <>
                <h2
                  className="eyebrow product-hero__label"
                  data-reveal
                >
                  {t('productSingle.shortDesc')}
                </h2>
                <p
                  className="product-hero__desc"
                  data-reveal
                >
                  {description}
                </p>
              </>
            )}

            <h2
              className="eyebrow product-hero__label"
              id="buy"
              data-reveal
            >
              {buyHere}
            </h2>
            {purchase.type === 'pharmacies' ? (
              <ul
                className="pharmacies"
                data-reveal
              >
                {purchase.pharmacies.map(({ id, name, logo, url }) => (
                  <li key={id}>
                    <a
                      className="pharmacy"
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="pharmacy__logo">
                        <img
                          src={logo}
                          alt=""
                          loading="lazy"
                        />
                      </span>
                      <span className="pharmacy__name">
                        {name}
                        <i
                          className="bi bi-arrow-up-right"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="sr-only">{t('productSingle.opensInNewTab')}</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <div
                className="office"
                data-reveal
              >
                <a
                  className="office__card"
                  href={purchase.office.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span
                    className="office__pin"
                    aria-hidden="true"
                  >
                    <i className="bi bi-geo-alt-fill" />
                  </span>
                  <span className="office__cta">{t('productSingle.viewOnMap')}</span>
                  <i
                    className="bi bi-arrow-up-right office__arrow"
                    aria-hidden="true"
                  />
                  <span className="sr-only">
                    {t(purchase.office.addressKey)} {t('productSingle.opensInNewTab')}
                  </span>
                </a>
                <p className="office__address">{t(purchase.office.addressKey)}</p>
              </div>
            )}

            {annotationData && (
              <a
                className="link-arrow product-hero__more"
                href="#full-anotation"
                data-reveal
              >
                {t('productSingle.fullAnnotation')}
                <i
                  className="bi bi-arrow-right"
                  aria-hidden="true"
                />
              </a>
            )}
          </div>
        </div>
      </section>

      {annotationData && <ProductAnnotation data={annotationData} />}

      {/* the notice and the ratings share one sheet of graph paper */}
      <div className="is-ground">
        <Disclaimer ground={false} />

        <section
          className="section product-ratings"
          id="ratings"
          aria-labelledby="product-ratings-title"
        >
          <div className="container">
            <div className="section-head">
              <h2
                id="product-ratings-title"
                className="title-lg"
                data-reveal
              >
                {t('ratings.productSectionTitle')}
              </h2>
              <span
                className="gold-bar"
                aria-hidden="true"
                data-reveal="line"
              />
            </div>
            <RatingsPanel
              productHandle={handle}
              summary={ratingSummary}
              onCreated={refreshRatingSummary}
            />
          </div>
        </section>
      </div>
    </article>
  );
}

export default ProductView;
