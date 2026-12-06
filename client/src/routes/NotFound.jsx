import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLoader } from '../context/LoaderContext';

function NotFound() {
  const { t } = useTranslation();

  const { useFakeLoader } = useLoader();
  useEffect(() => useFakeLoader(), []);

  return (
    <section className="section notfound">
      <div className="notfound__inner container">
        <p className="notfound__code tabular">404</p>
        <h1 className="title-xl">{t('notFound.title')}</h1>
        <p className="notfound__text lead">{t('notFound.text')}</p>

        <div className="notfound__actions">
          <Link
            to="/"
            className="btn btn--primary"
          >
            {t('notFound.button')}
          </Link>
          <Link
            to="/products"
            className="btn btn--secondary"
          >
            {t('home.button')}
          </Link>
        </div>
      </div>
    </section>
  );
}

export default NotFound;
