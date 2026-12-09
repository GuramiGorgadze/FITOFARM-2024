import React, { useEffect } from 'react';
import { LangLink } from '../components';
import { useTranslation } from 'react-i18next';
import { useLoader } from '../context/LoaderContext';

function NotFound() {
  const { t } = useTranslation();

  const { useFakeLoader } = useLoader();
  useEffect(() => useFakeLoader(), []);

  return (
    <div className="page notfound is-ground">
      <div className="notfound__grid container">
        <div className="notfound__text">
          <p
            className="eyebrow"
            data-reveal
          >
            {t('notFound.eyebrow')}
          </p>
          <h1
            className="title-xl"
            data-reveal
          >
            {t('notFound.title')}
          </h1>
          <span
            className="gold-bar"
            aria-hidden="true"
            data-reveal="line"
          />
          <p data-reveal>{t('notFound.text')}</p>
          <LangLink
            to="/"
            className="btn"
            data-reveal
          >
            <i
              className="bi bi-arrow-left"
              aria-hidden="true"
            />
            {t('notFound.button')}
          </LangLink>
        </div>

        <div
          className="notfound__badge"
          aria-hidden="true"
          data-reveal="card"
        >
          <span className="tabular">404</span>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
