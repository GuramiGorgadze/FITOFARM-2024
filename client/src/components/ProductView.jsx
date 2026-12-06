import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import ProductAnnotation from './ProductAnnotation';
import ProductLabel from './ProductLabel';
import Disclaimer from './Disclaimer';
import RatingBadge from './RatingBadge';
import RatingsPanel from './RatingsPanel';
import useDocumentTitle from '../hooks/useDocumentTitle';
import useMetaDescription from '../hooks/useMetaDescription';
import useProductSchema from '../hooks/useProductSchema';
import useProductRatingSummary from '../hooks/useProductRatingSummary';
import { SPEC_ROWS, getPurchase, localized, resolveLang } from '../data/products';

// Full product page, shared by the static product routes and products that
// come from the API: photo (or typeset label) and summary, characteristics,
// where to buy, the leaflet, the disclaimer and customer ratings.
function ProductView({ product }) {
  const { t, i18n } = useTranslation();
  const lang = resolveLang(i18n.language);
  const handle = product?.handle;

  useDocumentTitle(
    product?.title?.[lang] ? `${product.title[lang]} — ${t('seo.productSingle')}` : undefined
  );
  useMetaDescription(product?.shortDescription?.[lang]);
  const [ratingSummary, refreshRatingSummary] = useProductRatingSummary(handle);
  useProductSchema(product, lang, ratingSummary);

  if (!product) return null;

  const { brandName, characteristics = {}, fullAnnotation = {}, images = [] } = product;
  const title = localized(product.title, lang);
  const description = localized(product.shortDescription, lang);
  const brand = brandName?.[lang] || {};
  const ingredients = characteristics.activeSubstance?.[lang] || [];
  const volume = localized(characteristics.dosage, lang);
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
      {/* ---- summary ------------------------------------------------------- */}
      <header className="product-hero">
        <div className="container">
          <nav
            className="breadcrumb"
            aria-label={t('nav.breadcrumb')}
          >
            <ol>
              <li>
                <Link to="/products">{t('nav.products')}</Link>
              </li>
              <li aria-current="page">{title}</li>
            </ol>
          </nav>

          <div className="product-hero__grid">
            <div className="product-hero__media">
              {image ? (
                <img
                  src={image}
                  alt={title}
                  width="528"
                  height="730"
                  fetchPriority="high"
                />
              ) : (
                <ProductLabel
                  product={product}
                  decorative
                />
              )}
            </div>

            <div className="product-hero__info">
              {(annotation?.form || volume) && (
                <ul className="inline-list product-hero__meta">
                  {annotation?.form && <li>{annotation.form}</li>}
                  {volume && <li className="tabular">{volume}</li>}
                </ul>
              )}
              <h1 className="product-hero__title title-xl">{title}</h1>
              {brand.secondary && (
                <p
                  className="product-hero__latin"
                  lang="en"
                >
                  {brand.secondary}
                </p>
              )}

              <RatingBadge
                summary={ratingSummary}
                href="#ratings"
                variant="product"
              />

              {description && <p className="product-hero__lead">{description}</p>}

              {ingredients.length > 0 && (
                <div className="product-hero__composition">
                  <p className="label">{t('productCard.composition')}</p>
                  <ul className="inline-list">
                    {ingredients.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="product-hero__actions">
                <a
                  className="btn btn--primary"
                  href="#buy"
                >
                  {buyHere}
                </a>
                {annotationData && (
                  <a
                    className="btn btn--secondary"
                    href="#full-anotation"
                  >
                    {t('productSingle.fullAnnotation')}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ---- characteristics + where to buy --------------------------------- */}
      <section className="section product-details is-subtle">
        <div className="product-details__grid container">
          <div className="product-specs">
            <h2 className="title-md">{t('productSingle.characteristics')}</h2>
            <dl className="spec-list">
              {specs.map(({ key, label, value }) => (
                <div key={key}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div
            className="product-buy"
            id="buy"
          >
            <h2 className="title-md">{buyHere}</h2>

            {purchase.type === 'pharmacies' ? (
              <ul className="pharmacy-list">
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
                      <span className="pharmacy__name">{name}</span>
                      <i
                        className="bi bi-box-arrow-up-right pharmacy__arrow"
                        aria-hidden="true"
                      />
                      <span className="sr-only">{t('productSingle.opensInNewTab')}</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <a
                className="office-card"
                href={purchase.office.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="office-card__label">{t('info.officeLabel')}</span>
                <span className="office-card__address">{t(purchase.office.addressKey)}</span>
                <span className="office-card__cta">
                  {t('productSingle.viewOnMap')}
                  <i
                    className="bi bi-box-arrow-up-right"
                    aria-hidden="true"
                  />
                </span>
                <span className="sr-only">{t('productSingle.opensInNewTab')}</span>
              </a>
            )}
          </div>
        </div>
      </section>

      {annotationData && <ProductAnnotation data={annotationData} />}

      <Disclaimer />

      {/* ---- ratings --------------------------------------------------------- */}
      <section
        className="section product-ratings"
        id="ratings"
        aria-labelledby="product-ratings-title"
      >
        <div className="container">
          <h2
            id="product-ratings-title"
            className="title-lg product-ratings__title"
          >
            {t('ratings.productSectionTitle')}
          </h2>
          <RatingsPanel
            productHandle={handle}
            summary={ratingSummary}
            onCreated={refreshRatingSummary}
          />
        </div>
      </section>
    </article>
  );
}

export default ProductView;
