import React from 'react';
import LangLink from './LangLink';
import { useTranslation } from 'react-i18next';
import StarRating from './StarRating';

// Compact "stars + average + count" pill.
//   summary: { average, count }
//   to:      site path (renders a link in the page's language)   |   href: in-page anchor (renders <a>)
//   variant: 'hero' | 'footer' | 'card' | 'product'  (styling only)
//   any other prop (data-reveal) goes to the pill itself
function RatingBadge({ summary, to, href, variant = 'hero', emptyLabel, ...rest }) {
  const { t } = useTranslation();
  const average = summary?.average || 0;
  const count = summary?.count || 0;
  const hasRatings = count > 0;

  const className = `rating-badge rating-badge--${variant}${hasRatings ? '' : ' rating-badge--empty'}`;
  const ariaLabel = hasRatings
    ? t('ratings.ariaLabel', { average: average.toFixed(1), count })
    : emptyLabel || t('ratings.noRatingsShort');

  const content = (
    <>
      <StarRating
        value={average}
        size={variant === 'card' ? 'sm' : 'md'}
      />
      {hasRatings ? (
        <span className="rating-badge__text">
          <strong className="rating-badge__average">{average.toFixed(1)}</strong>
          <span className="rating-badge__count">{t('ratings.count', { count })}</span>
        </span>
      ) : (
        <span className="rating-badge__text rating-badge__text--empty">
          {emptyLabel || t('ratings.noRatingsShort')}
        </span>
      )}
    </>
  );

  if (to) {
    return (
      <LangLink
        {...rest}
        className={className}
        to={to}
        aria-label={ariaLabel}
      >
        {content}
      </LangLink>
    );
  }

  if (href) {
    return (
      <a
        {...rest}
        className={className}
        href={href}
        aria-label={ariaLabel}
      >
        {content}
      </a>
    );
  }

  return (
    <div
      {...rest}
      className={className}
      role="img"
      aria-label={ariaLabel}
    >
      {content}
    </div>
  );
}

export default RatingBadge;
