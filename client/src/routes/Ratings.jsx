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
    <div className="page ratings-page is-ground">
      <div className="container">
        <PageHero title={t('ratings.title')}>
          <p>{t('ratings.intro')}</p>
        </PageHero>
        <RatingsPanel
          summary={siteSummary}
          onCreated={refreshSiteSummary}
        />
      </div>
    </div>
  );
}

export default Ratings;
