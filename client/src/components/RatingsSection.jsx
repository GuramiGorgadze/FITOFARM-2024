import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useRatings } from '../context/RatingsContext';
import StarRating from './StarRating';
import RatingList from './RatingList';

// Homepage section: the overall score on the left, the latest reviews on the right.
function RatingsSection() {
  const { t } = useTranslation();
  const { siteSummary } = useRatings();
  const average = siteSummary?.average || 0;
  const count = siteSummary?.count || 0;

  return (
    <section
      className="section ratings-section"
      aria-labelledby="ratings-section-title"
    >
      <div className="ratings-section__grid container">
        <div className="ratings-section__summary">
          <h2
            id="ratings-section-title"
            className="title-lg"
          >
            {t('ratings.sectionTitle')}
          </h2>

          <div className="score">
            <p className="score__value tabular">{count ? average.toFixed(1) : '–'}</p>
            <div className="score__meta">
              <StarRating
                value={average}
                size="lg"
                label={
                  count ? t('ratings.ariaLabel', { average: average.toFixed(1), count }) : undefined
                }
              />
              <p className="score__count">
                {count ? t('ratings.count', { count }) : t('ratings.noRatingsShort')}
              </p>
            </div>
          </div>

          <div className="ratings-section__actions">
            <Link
              to="/ratings"
              className="btn btn--primary"
            >
              {t('ratings.leaveRating')}
            </Link>
            {count > 3 && (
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

        <RatingList
          pageSize={3}
          paginate={false}
        />
      </div>
    </section>
  );
}

export default RatingsSection;
