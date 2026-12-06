import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useLoader } from '../context/LoaderContext';
import { PageHero } from '../components';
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
        title={t('about.title')}
        lead={t('about.whoText1')}
      />

      {/* ---- what we believe ---------------------------------------------- */}
      <section
        className="section about-statement"
        aria-labelledby="about-statement-title"
      >
        <div className="about-statement__grid container">
          <h2
            id="about-statement-title"
            className="label about-statement__label"
          >
            {t('about.whoTitle')}
          </h2>
          <p className="about-statement__text">{t('about.whoText2')}</p>
        </div>
      </section>

      {/* ---- production ------------------------------------------------------ */}
      <section
        className="section section--ruled about-production"
        aria-labelledby="about-production-title"
      >
        <div className="about-production__grid container">
          <div className="about-production__text">
            <p className="about-production__kicker">{t('home.originEyebrow')}</p>
            <h2
              id="about-production-title"
              className="title-lg"
            >
              {t('home.originTitle')}
            </h2>
            <p>{t('about.productsText')}</p>
          </div>

          <div className="about-production__media">
            <img
              src={ProductionImage}
              alt={t('about.mountainAlt')}
              width="1600"
              height="897"
              loading="lazy"
            />
          </div>
        </div>

        <div className="about-map container">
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
            <p className="label">{t('info.productionLabel')}</p>
            <p className="about-map__address">{t('info.office2Address')}</p>
            <a
              className="link-arrow"
              href={farmMapUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('about.viewOnMaps')}
              <i
                className="bi bi-box-arrow-up-right"
                aria-hidden="true"
              />
              <span className="sr-only">{t('productSingle.opensInNewTab')}</span>
            </a>
          </div>
        </div>
      </section>

      {/* ---- why us ---------------------------------------------------------- */}
      <section
        className="section about-why is-subtle"
        aria-labelledby="about-why-title"
      >
        <div className="container">
          <h2
            id="about-why-title"
            className="title-lg about-why__title"
          >
            {t('about.whyTitle')}
          </h2>

          <ul className="reasons">
            {REASONS.map((n) => (
              <li
                className="reason"
                key={n}
              >
                <h3 className="reason__title">{t(`about.reason${n}Title`)}</h3>
                <p className="reason__text">{t(`about.reason${n}Text`)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export default About;
