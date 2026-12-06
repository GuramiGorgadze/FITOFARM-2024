import React from 'react';
import { useTranslation } from 'react-i18next';

// Statutory notice for dietary supplements.
function Disclaimer() {
  const { t } = useTranslation();

  return (
    <aside className="disclaimer container">
      <p className="disclaimer__box">
        <i
          className="bi bi-info-circle disclaimer__icon"
          aria-hidden="true"
        />
        <span>{t('disclaimer')}</span>
      </p>
    </aside>
  );
}

export default Disclaimer;
