import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useLoader } from '../context/LoaderContext';
import { PageHero, Reveal } from '../components';
import { Botanical } from '../components/art';
import { FARM_MAP } from '../data/contact';
import ProductionImage from '../assets/pharmacy-image.webp';

const REASONS = [1, 2, 3];

function About() {
  const { t } = useTranslation();

  const { useFakeLoader } = useLoader();
  useEffect(() => useFakeLoader(), []);

  const farmMapSrc = `https://www.google.com/maps?q=${FARM_MAP.lat},${FARM_MAP.lng}&z=${FARM_MAP.zoom}&t=${FARM_MAP.type}&output=embed`;
  const farmMapUrl = `https://www.google.com/maps?q=${FARM_MAP.lat},${FARM_MAP.lng}&z=${FARM_MAP.zoom}`;

  return (
    <>
      <PageHero
        eyebrow={t('about.whoTitle')}
        title={t('about.title')}
        lead={t('about.whoText1')}
        plants={['valerian', 'mint']}
      />

      {/* ---- belief ------------------------------------------------------ */}
      <section className="section about-belief">
        <Reveal className="about-belief__inner container container--narrow">
          <Botanical
            name="hawthorn"
            className="about-belief__plant"
          />
          <blockquote className="about-belief__quote">
            <p>{t('about.whoText2')}</p>
          </blockquote>
          <p className="about-belief__sign">
            {t('nav.title')}
            <span>-2024</span>
          </p>
        </Reveal>
      </section>

      {/* ---- production --------------------------------------------------- */}
      <section className="section about-production">
        <div className="about-production__inner container">
          <Reveal className="about-production__text">
            <p className="eyebrow">{t('home.originEyebrow')}</p>
            <h2 className="title-lg">{t('home.originTitle')}</h2>
            <p>{t('about.productsText')}</p>
          </Reveal>

          <Reveal
            className="about-production__media"
            delay={120}
          >
            <div className="about-production__arch">
              <img
                src={ProductionImage}
                alt={t('about.mountainAlt')}
                width="1600"
                height="897"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>

        <Reveal className="about-map container">
          <div className="about-map__frame">
            <iframe
              className="about-map__iframe"
              title={t('about.farmAlt')}
              src={farmMapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className="about-map__card">
            <span
              className="about-map__pin"
              aria-hidden="true"
            >
              <i className="bi bi-geo-alt-fill" />
            </span>
            <div>
              <p className="about-map__label">{t('info.productionLabel')}</p>
              <p className="about-map__address">{t('info.office2Address')}</p>
              <a
                className="link-arrow"
                href={farmMapUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('about.viewOnMaps')}
                <i
                  className="bi bi-arrow-up-right"
                  aria-hidden="true"
                />
                <span className="sr-only">{t('productSingle.opensInNewTab')}</span>
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ---- why us ---------------------------------------------------------- */}
      <section className="section about-why">
        <div className="container">
          <Reveal className="section-head section-head--center">
            <p className="eyebrow">{t('nav.title')}-2024</p>
            <h2 className="title-lg">{t('about.whyTitle')}</h2>
          </Reveal>

          <ol className="about-why__grid">
            {REASONS.map((n) => (
              <Reveal
                as="li"
                className="reason"
                key={n}
                delay={(n - 1) * 110}
              >
                <span
                  className="reason__index"
                  aria-hidden="true"
                >
                  {`0${n}`}
                </span>
                <h3 className="reason__title">{t(`about.reason${n}Title`)}</h3>
                <p className="reason__text">{t(`about.reason${n}Text`)}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

export default About;
