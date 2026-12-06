import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useLoader } from '../context/LoaderContext';
import { useRatings } from '../context/RatingsContext';
import { PageHero, RatingsPanel } from '../components';

function Ratings() {
  const { t } = useTranslation();

  const { useFakeLoader } = useLoader();
  useEffect(() => useFakeLoader(), []);

  const { siteSummary, refreshSiteSummary } = useRatings();

  return (
    <>
      <PageHero
        eyebrow={t('ratings.eyebrow')}
        title={t('ratings.title')}
        lead={t('ratings.intro')}
        plants={['blueberry', 'hawthorn']}
      />

      <section className="section ratings-page">
        <div className="container">
          <RatingsPanel
            summary={siteSummary}
            onCreated={refreshSiteSummary}
          />
        </div>
      </section>
    </>
  );
}

export default Ratings;
