import React from 'react';
import clsx from 'clsx';
import { Botanical, Mountains } from './art';

// Header band shared by the inner pages: label, serif title, optional intro,
// herbs on the right and the mountain line underneath.
function PageHero({ eyebrow, title, lead, plants = ['valerian', 'mint'], className, children }) {
  return (
    <header className={clsx('page-hero', className)}>
      <div className="page-hero__inner container">
        <div className="page-hero__text">
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 className="page-hero__title title-xl">{title}</h1>
          {lead && <p className="page-hero__lead lead">{lead}</p>}
          {children}
        </div>

        <div
          className="page-hero__art"
          aria-hidden="true"
        >
          {plants.map((name) => (
            <Botanical
              key={name}
              name={name}
              className="page-hero__plant"
            />
          ))}
        </div>
      </div>

      <Mountains className="page-hero__mountains" />
    </header>
  );
}

export default PageHero;
