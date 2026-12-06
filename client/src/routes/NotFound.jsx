import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLoader } from '../context/LoaderContext';
import { Botanical, Mountains } from '../components/art';

function NotFound() {
  const { t } = useTranslation();

  const { useFakeLoader } = useLoader();
  useEffect(() => useFakeLoader(), []);

  return (
    <section className="notfound">
      <div className="notfound__inner container container--narrow">
        <div
          className="notfound__visual"
          aria-hidden="true"
        >
          <span className="notfound__digit">4</span>
          <span className="notfound__window">
            <Mountains className="notfound__ridges" />
            <Botanical
              name="valerian"
              className="notfound__plant"
            />
          </span>
          <span className="notfound__digit">4</span>
        </div>

        <p className="eyebrow">{t('notFound.eyebrow')}</p>
        <h1 className="notfound__title title-lg">{t('notFound.title')}</h1>
        <p className="notfound__text lead">{t('notFound.text')}</p>

        <Link
          to="/"
          className="btn btn--primary"
        >
          <i
            className="bi bi-arrow-left"
            aria-hidden="true"
          />
          {t('notFound.button')}
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
