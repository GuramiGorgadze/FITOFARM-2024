import React, { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import HomePic from '../assets/home.webp';
import { Info, RatingBadge, RatingsSection, LangLink } from '../components';
import { useLoader } from '../context/LoaderContext';
import { useRatings } from '../context/RatingsContext';
import useFitText from '../hooks/useFitText';

function Home() {
  const { t, i18n } = useTranslation();

  const { useFakeLoader } = useLoader();
  useEffect(() => useFakeLoader(), []);

  const { siteSummary } = useRatings();

  // the name fills the width of the text column, as on the first website
  const titleRef = useRef(null);
  useFitText(titleRef, { min: 32, max: 112, watch: [i18n.language] });

  return (
    <>
      <section className="home-hero is-ground">
        {/* runs up the left edge on wide screens, as on seo.ge */}
        <p
          className="home-hero__motto"
          aria-hidden="true"
        >
          {t('home.motto')}
        </p>

        <div className="home-hero__grid container">
          <div className="home-hero__text">
            <p
              className="eyebrow"
              data-reveal
            >
              {t('home.slogan')}
            </p>

            <RatingBadge
              summary={siteSummary}
              to="/ratings"
              variant="hero"
              data-reveal
            />

            <h1
              className="home-hero__title"
              data-reveal
            >
              <span
                className="home-hero__name"
                ref={titleRef}
              >
                {t('home.title')}
                <span className="home-hero__year">-2024</span>
              </span>
            </h1>

            <span
              className="home-hero__rule"
              aria-hidden="true"
              data-reveal="line"
            />

            <p
              className="home-hero__lead"
              data-reveal
            >
              {t('home.text1')}
            </p>
            <p
              className="home-hero__body"
              data-reveal
            >
              {t('home.text2')}
            </p>

            <LangLink
              to="/products"
              className="btn home-hero__cta"
              data-reveal
            >
              {t('home.button')}
              <i
                className="bi bi-arrow-right"
                aria-hidden="true"
              />
            </LangLink>
          </div>

          <div
            className="home-hero__media media-frame"
            data-reveal="photo"
          >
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

      <RatingsSection />

      <Info />
    </>
  );
}

export default Home;
