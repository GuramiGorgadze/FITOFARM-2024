import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import HomePic from '../assets/home.webp';
import ProductionImage from '../assets/pharmacy-image.webp';
import { Info, ProductCard, RatingBadge, RatingsSection } from '../components';
import { useLoader } from '../context/LoaderContext';
import { useRatings } from '../context/RatingsContext';
import { PHARMACIES, STATIC_PRODUCTS } from '../data/products';
import useProductRatingSummaries from '../hooks/useProductRatingSummaries';

function Home() {
  const { t } = useTranslation();

  const { useFakeLoader } = useLoader();
  useEffect(() => useFakeLoader(), []);

  const { siteSummary } = useRatings();
  const productRatings = useProductRatingSummaries();

  return (
    <>
      {/* ---- hero ---------------------------------------------------------- */}
      <section className="home-hero is-brand">
        <div className="home-hero__grid container">
          <div className="home-hero__text">
            <p className="home-hero__kicker">{t('home.eyebrow')}</p>
            <h1 className="home-hero__title title-display">{t('home.slogan')}</h1>
            <p className="home-hero__lead lead">{t('home.text1')}</p>

            <div className="home-hero__actions">
              <Link
                to="/products"
                className="btn btn--primary"
              >
                {t('home.button')}
              </Link>
              <Link
                to="/products/fitosed-25ml#buy"
                className="btn btn--secondary"
              >
                {t('home.whereToBuy')}
              </Link>
            </div>

            <RatingBadge
              summary={siteSummary}
              to="/ratings"
              variant="hero"
            />
          </div>

          <div className="home-hero__media">
            <img
              src={HomePic}
              alt={t('home.fitoAlt')}
              width="528"
              height="730"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      {/* ---- facts and where it is sold ------------------------------------ */}
      <section
        className="home-facts"
        aria-label={t('home.availableIn')}
      >
        <div className="home-facts__grid container">
          <dl className="facts">
            <div className="fact">
              <dt className="fact__label">{t('home.facts.natural')}</dt>
              <dd className="fact__value tabular">100%</dd>
            </div>
            <div className="fact">
              <dt className="fact__label">{t('home.facts.years')}</dt>
              <dd className="fact__value tabular">30</dd>
            </div>
            <div className="fact">
              <dt className="fact__label">{t('home.facts.pharmacies')}</dt>
              <dd className="fact__value tabular">{PHARMACIES.length}</dd>
            </div>
          </dl>

          <div className="stockists">
            <p className="stockists__title label">{t('home.availableIn')}</p>
            <ul className="stockists__list">
              {PHARMACIES.map(({ id, name, logo, url }) => (
                <li key={id}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={name}
                  >
                    <img
                      src={logo}
                      alt={name}
                      loading="lazy"
                    />
                    <span className="sr-only">{t('productSingle.opensInNewTab')}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---- products: every ingredient is on the label --------------------- */}
      <section
        className="section home-products"
        aria-labelledby="home-products-title"
      >
        <div className="container">
          <div className="section-head">
            <h2
              id="home-products-title"
              className="title-lg"
            >
              {t('home.compositionTitle')}
            </h2>
            <p>{t('about.reason2Text')}</p>
          </div>

          <div className="product-grid">
            {STATIC_PRODUCTS.map((product) => (
              <ProductCard
                key={product.handle}
                product={product}
                rating={productRatings[product.handle]}
                layout="stacked"
                labelOnly
              />
            ))}
          </div>
        </div>
      </section>

      {/* ---- where it is made ------------------------------------------------- */}
      <section
        className="section home-origin is-inverse"
        aria-labelledby="home-origin-title"
      >
        <div className="home-origin__grid container">
          <div className="home-origin__text">
            <p className="home-origin__kicker">{t('home.originEyebrow')}</p>
            <h2
              id="home-origin-title"
              className="title-lg"
            >
              {t('home.originTitle')}
            </h2>
            <p>{t('about.productsText')}</p>
            <Link
              to="/about"
              className="btn btn--inverse"
            >
              {t('nav.about')}
            </Link>
          </div>

          <div className="home-origin__media">
            <img
              src={ProductionImage}
              alt={t('about.mountainAlt')}
              width="1600"
              height="897"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <RatingsSection />

      <Info />
    </>
  );
}

export default Home;
