import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import clsx from 'clsx';
import ProductAnnotation from './ProductAnnotation';
import Disclaimer from './Disclaimer';
import RatingBadge from './RatingBadge';
import RatingsPanel from './RatingsPanel';
import Reveal from './Reveal';
import { Botanical, Bottle, Mountains } from './art';
import useDocumentTitle from '../hooks/useDocumentTitle';
import useMetaDescription from '../hooks/useMetaDescription';
import useProductSchema from '../hooks/useProductSchema';
import useProductRatingSummary from '../hooks/useProductRatingSummary';
import { SPEC_ROWS, getPresentation, getPurchase, localized, resolveLang } from '../data/products';

// Full product page, shared by the static product routes and products that
// come from the API: hero, characteristics, where to buy, the leaflet text,
// the disclaimer and customer ratings.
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
  const volume = localized(characteristics.dosage, lang).split(',')[0];
  const image = images[0];
  const { plants, tone } = getPresentation(handle);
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
    <article className={clsx('product-page', `product-page--${tone}`)}>
      {/* ---- hero -------------------------------------------------------- */}
      <header className="product-hero">
        <div className="product-hero__inner container">
          <div className="product-hero__media">
            <div
              className="product-hero__plants"
              aria-hidden="true"
            >
              {plants.map((plant) => (
                <Botanical
                  key={plant}
                  name={plant}
                  className="product-hero__plant"
                />
              ))}
            </div>
            <div className={clsx('product-hero__arch', { 'product-hero__arch--photo': image })}>
              {image ? (
                <img
                  src={image}
                  alt={title}
                  width="528"
                  height="730"
                  fetchPriority="high"
                />
              ) : (
                <Bottle
                  className="product-hero__bottle"
                  name={brand.primary || title}
                  volume={volume}
                />
              )}
            </div>
          </div>

          <div className="product-hero__info">
            <nav
              className="breadcrumb"
              aria-label={t('nav.breadcrumb')}
            >
              <Link to="/products">{t('nav.products')}</Link>
              <i
                className="bi bi-chevron-right"
                aria-hidden="true"
              />
              <span aria-current="page">{title}</span>
            </nav>

            {annotation?.form && <p className="eyebrow">{annotation.form}</p>}
            <h1 className="product-hero__title">{title}</h1>
            {brand.secondary && <p className="product-hero__latin">{brand.secondary}</p>}

            <RatingBadge
              summary={ratingSummary}
              href="#ratings"
              variant="product"
            />

            {description && <p className="product-hero__lead">{description}</p>}

            {ingredients.length > 0 && (
              <ul className="chips">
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

            <div className="product-hero__actions">
              <a
                className="btn btn--primary"
                href="#buy"
              >
                {buyHere}
                <i
                  className="bi bi-arrow-down"
                  aria-hidden="true"
                />
              </a>
              {annotationData && (
                <a
                  className="btn btn--ghost"
                  href="#full-anotation"
                >
                  {t('productSingle.fullAnnotation')}
                </a>
              )}
            </div>
          </div>
        </div>

        <Mountains className="product-hero__mountains" />
      </header>

      {/* ---- characteristics + where to buy --------------------------------- */}
      <section className="section product-details">
        <div className="product-details__grid container">
          <Reveal className="product-specs">
            <h2 className="title-md">{t('productSingle.characteristics')}</h2>
            <dl className="spec-list">
              {specs.map(({ key, label, value }) => (
                <div
                  className={clsx('spec-list__row', `spec-list__row--${key}`)}
                  key={key}
                >
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal
            className="product-buy"
            id="buy"
            delay={120}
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
                        className="bi bi-arrow-up-right pharmacy__arrow"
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
                <span
                  className="office-card__map"
                  aria-hidden="true"
                >
                  <Mountains className="office-card__ridges" />
                  <span className="office-card__pin">
                    <i className="bi bi-geo-alt-fill" />
                  </span>
                </span>
                <span className="office-card__body">
                  <span className="office-card__label">{t('info.officeLabel')}</span>
                  <span className="office-card__address">{t(purchase.office.addressKey)}</span>
                  <span className="office-card__cta">
                    {t('productSingle.viewOnMap')}
                    <i
                      className="bi bi-arrow-up-right"
                      aria-hidden="true"
                    />
                  </span>
                </span>
                <span className="sr-only">{t('productSingle.opensInNewTab')}</span>
              </a>
            )}
          </Reveal>
        </div>
      </section>

      {annotationData && <ProductAnnotation data={annotationData} />}

      <Disclaimer />

      {/* ---- ratings --------------------------------------------------------- */}
      <section
        className="section product-ratings"
        id="ratings"
      >
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">{t('ratings.eyebrow')}</p>
            <h2 className="title-lg">{t('ratings.productSectionTitle')}</h2>
          </div>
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
