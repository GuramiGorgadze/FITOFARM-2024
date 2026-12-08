import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useLoader } from '../context/LoaderContext';
import { PageHero } from '../components';
import ProductionImage from '../assets/pharmacy-image.webp';
import { FARM_MAP } from '../data/contact';

const REASONS = [1, 2, 3];

function About() {
  const { t } = useTranslation();

  const { useFakeLoader } = useLoader();
  useEffect(() => useFakeLoader(), []);

  const farmMapSrc = `https://www.google.com/maps?q=${FARM_MAP.lat},${FARM_MAP.lng}&z=${FARM_MAP.zoom}&t=${FARM_MAP.type}&output=embed`;
  const farmMapUrl = `https://www.google.com/maps?q=${FARM_MAP.lat},${FARM_MAP.lng}&z=${FARM_MAP.zoom}`;

  return (
    <div className="page about is-ground">
      <div className="container">
        <PageHero title={t('about.title')} />

        {/* who we are, beside the map of the farm */}
        <section
          className="about-row"
          aria-labelledby="about-who"
        >
          <div className="about-row__media about-map media-frame">
            <iframe
              title={t('about.farmAlt')}
              src={farmMapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <a
              className="about-map__link"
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

          <div className="about-row__text">
            <h2
              id="about-who"
              className="eyebrow"
            >
              {t('about.whoTitle')}
            </h2>
            <p>{t('about.whoText1')}</p>
            <p>{t('about.whoText2')}</p>
          </div>
        </section>

        {/* our products, beside the production line */}
        <section
          className="about-row about-row--flip"
          aria-labelledby="about-products"
        >
          <div className="about-row__text">
            <h2
              id="about-products"
              className="eyebrow"
            >
              {t('about.productsTitle')}
            </h2>
            <p>{t('about.productsText')}</p>
          </div>

          <div className="about-row__media about-photo media-frame">
            <img
              src={ProductionImage}
              alt={t('about.mountainAlt')}
              width="1600"
              height="897"
              loading="lazy"
            />
          </div>
        </section>

        {/* why people choose us */}
        <section
          className="about-why"
          aria-labelledby="about-why"
        >
          <h2
            id="about-why"
            className="eyebrow"
          >
            {t('about.whyTitle')}
          </h2>
          <ul className="reasons">
            {REASONS.map((n) => (
              <li
                className="reason"
                key={n}
              >
                <span
                  className="reason__index tabular"
                  aria-hidden="true"
                >
                  0{n}
                </span>
                <h3 className="reason__title">{t(`about.reason${n}Title`)}</h3>
                <p className="reason__text">{t(`about.reason${n}Text`)}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

export default About;
