import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useRatings } from '../context/RatingsContext';
import RatingBadge from './RatingBadge';
import RatingList from './RatingList';

// Homepage reviews: centred heading with the overall score, the three latest
// reviews, then "rate us" and a link to all of them.
function RatingsSection() {
  const { t } = useTranslation();
  const { siteSummary } = useRatings();
  const count = siteSummary?.count || 0;

  return (
    <section
      className="section reviews"
      aria-labelledby="reviews-title"
    >
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">{t('ratings.eyebrow')}</p>
          <h2
            id="reviews-title"
            className="title-lg"
          >
            {t('ratings.sectionTitle')}
          </h2>
          <RatingBadge
            summary={siteSummary}
            variant="product"
          />
        </div>

        <RatingList
          pageSize={3}
          paginate={false}
        />

        <div className="reviews__actions">
          <Link
            to="/ratings"
            className="btn"
          >
            {t('ratings.leaveRating')}
            <i
              className="bi bi-arrow-right"
              aria-hidden="true"
            />
          </Link>
          {count > 3 && (
            <Link
              to="/ratings"
              className="link-arrow"
            >
              {t('ratings.seeAll')}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

export default RatingsSection;
