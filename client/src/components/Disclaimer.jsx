import React from 'react';
import clsx from 'clsx';
import { useTranslation } from 'react-i18next';

// Statutory notice for dietary supplements: a pale yellow box on the graph
// paper. Pass ground={false} when the page around it already has the paper.
function Disclaimer({ ground = true }) {
  const { t } = useTranslation();

  return (
    <aside className={clsx('disclaimer', { 'is-ground': ground })}>
      <div className="container">
        <p
          className="disclaimer__box"
          data-reveal
        >
          <i
            className="bi bi-exclamation-circle-fill disclaimer__icon"
            aria-hidden="true"
          />
          <span>{t('disclaimer')}</span>
        </p>
      </div>
    </aside>
  );
}

export default Disclaimer;
