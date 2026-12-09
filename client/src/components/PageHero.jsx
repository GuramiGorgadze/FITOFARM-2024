import React from 'react';
import clsx from 'clsx';
import Accent from './Accent';

// Title of the inner pages, as on the first website: an optional eyebrow, the
// title in CAPS, centred, with the gold bar under it. Sits on the page's own
// ground; anything passed as children follows the bar (a date, an intro).
// Words between asterisks in the title are set in the logo green (Accent).
function PageHero({ kicker, title, className, children }) {
  return (
    <header className={clsx('page-head', className)}>
      {kicker && (
        <p
          className="eyebrow eyebrow--center"
          data-reveal
        >
          {kicker}
        </p>
      )}
      <h1
        className="page-head__title title-xl"
        data-reveal
      >
        <Accent>{title}</Accent>
      </h1>
      <span
        className="gold-bar gold-bar--center"
        aria-hidden="true"
        data-reveal="line"
      />
      {children}
    </header>
  );
}

export default PageHero;
