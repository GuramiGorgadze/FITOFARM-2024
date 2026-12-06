import React from 'react';
import clsx from 'clsx';

// Title band of the inner pages, on the brand's mint: an optional kicker line,
// the page title in CAPS and a short introduction.
function PageHero({ kicker, title, lead, className, children }) {
  return (
    <header className={clsx('page-hero is-brand', className)}>
      <div className="page-hero__inner container">
        {kicker && <p className="page-hero__kicker">{kicker}</p>}
        <h1 className="page-hero__title title-xl">{title}</h1>
        {lead && <p className="page-hero__lead lead">{lead}</p>}
        {children}
      </div>
    </header>
  );
}

export default PageHero;
