import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import HomePic from '../assets/home.webp';
import { Info, ProductCard, RatingBadge, RatingsSection, Reveal } from '../components';
import { Botanical, Mountains, Seal } from '../components/art';
import { useLoader } from '../context/LoaderContext';
import { useRatings } from '../context/RatingsContext';
import { STATIC_PRODUCTS } from '../data/products';
import useProductRatingSummaries from '../hooks/useProductRatingSummaries';

// The herbs drawn on the page and the product each one goes into.
const HERBS = [
  { plant: 'valerian', product: 'nav.fitosed' },
  { plant: 'mint', product: 'nav.fitosed' },
  { plant: 'hawthorn', product: 'nav.fitosed' },
  { plant: 'bay', product: 'nav.diabetol-1' },
  { plant: 'blueberry', product: 'nav.diabetol-1' },
  { plant: 'nettle', product: 'nav.diabetol-1' },
];

const REASONS = [1, 2, 3];

function Home() {
  const { t } = useTranslation();

  const { useFakeLoader } = useLoader();
  useEffect(() => useFakeLoader(), []);

  const { siteSummary } = useRatings();
  const productRatings = useProductRatingSummaries();

  return (
    <>
      {/* ---- hero ---------------------------------------------------------- */}
      <section className="home-hero">
        <div className="home-hero__inner container">
          <div className="home-hero__text">
            <p className="eyebrow">{t('home.eyebrow')}</p>
            <h1 className="home-hero__title">{t('home.slogan')}</h1>
            <p className="home-hero__lead lead">{t('home.text1')}</p>

            <div className="home-hero__actions">
              <Link
                to="/products"
                className="btn btn--primary"
              >
                {t('home.button')}
                <i
                  className="bi bi-arrow-right"
                  aria-hidden="true"
                />
              </Link>
              <Link
                to="/about"
                className="btn btn--ghost"
              >
                {t('nav.about')}
              </Link>
            </div>

            <RatingBadge
              summary={siteSummary}
              to="/ratings"
              variant="hero"
            />
          </div>

          <div className="home-hero__visual">
            <Botanical
              name="valerian"
              className="home-hero__sprig home-hero__sprig--back"
            />
            <Botanical
              name="mint"
              className="home-hero__sprig home-hero__sprig--front"
            />
            <div className="home-hero__arch">
              <img
                src={HomePic}
                alt={t('home.fitoAlt')}
                width="528"
                height="730"
                fetchPriority="high"
              />
            </div>
            <Seal
              className="home-hero__seal"
              text={`${t('nav.title')}-2024 • ${t('home.seal')} • `}
            />
          </div>
        </div>
      </section>

      {/* ---- products ------------------------------------------------------- */}
      <section className="section home-products">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">{t('nav.products')}</p>
            <h2 className="title-lg">{t('about.productsTitle')}</h2>
            <p className="lead">{t('home.text2')}</p>
          </Reveal>

          <div className="product-grid">
            {STATIC_PRODUCTS.map((product, i) => (
              <Reveal
                key={product.handle}
                delay={i * 120}
              >
                <ProductCard
                  product={product}
                  rating={productRatings[product.handle]}
                  illustrated
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---- herbs ---------------------------------------------------------- */}
      <section className="home-herbs">
        <div className="container">
          <Reveal className="section-head section-head--center">
            <p className="eyebrow">{t('home.herbsEyebrow')}</p>
            <h2 className="title-lg">{t('home.herbsTitle')}</h2>
          </Reveal>

          <ul className="herb-plates">
            {HERBS.map((herb, i) => (
              <Reveal
                as="li"
                key={herb.plant}
                className="herb-plate"
                delay={(i % 3) * 90}
              >
                <Botanical
                  name={herb.plant}
                  className="herb-plate__drawing"
                />
                <p className="herb-plate__label">
                  <span className="herb-plate__name">{t(`home.herbs.${herb.plant}`)}</span>
                  <span className="herb-plate__product">{t(herb.product)}</span>
                </p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---- origin --------------------------------------------------------- */}
      <section className="section home-origin">
        <div className="container">
          <Reveal className="home-origin__panel">
            <div className="home-origin__text">
              <p className="eyebrow">{t('home.originEyebrow')}</p>
              <h2 className="title-lg">{t('home.originTitle')}</h2>
              <p>{t('about.productsText')}</p>
              <Link
                to="/about"
                className="btn btn--light"
              >
                {t('nav.about')}
                <i
                  className="bi bi-arrow-right"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <ol className="home-origin__reasons">
              {REASONS.map((n) => (
                <li key={n}>
                  <span
                    className="home-origin__num"
                    aria-hidden="true"
                  >
                    {`0${n}`}
                  </span>
                  <p>{t(`about.reason${n}Title`)}</p>
                </li>
              ))}
            </ol>

            <Botanical
              name="nettle"
              className="home-origin__plant"
            />
            <Mountains className="home-origin__mountains" />
          </Reveal>
        </div>
      </section>

      <RatingsSection />

      <Info />
    </>
  );
}

export default Home;
