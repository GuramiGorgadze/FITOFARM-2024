import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useRatings } from '../context/RatingsContext';
import RatingBadge from './RatingBadge';
import RatingList from './RatingList';
import Reveal from './Reveal';

// Homepage section: latest customer ratings + call to action.
function RatingsSection() {
  const { t } = useTranslation();
  const { siteSummary } = useRatings();

  return (
    <section className="section ratings-section">
      <div className="container">
        <Reveal className="ratings-section__head">
          <div className="section-head">
            <p className="eyebrow">{t('ratings.eyebrow')}</p>
            <h2 className="title-lg">{t('ratings.sectionTitle')}</h2>
          </div>
          <RatingBadge
            summary={siteSummary}
            variant="product"
          />
        </Reveal>

        <RatingList
          pageSize={3}
          paginate={false}
        />

        <div className="ratings-section__actions">
          <Link
            to="/ratings"
            className="btn btn--primary"
          >
            {t('ratings.leaveRating')}
            <i
              className="bi bi-arrow-right"
              aria-hidden="true"
            />
          </Link>
          {siteSummary.count > 3 && (
            <Link
              to="/ratings"
              className="link-arrow"
            >
              {t('ratings.seeAll')}
              <i
                className="bi bi-arrow-right"
                aria-hidden="true"
              />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

export default RatingsSection;
