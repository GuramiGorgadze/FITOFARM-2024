import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import clsx from 'clsx';

function ScrollToTopButton() {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 600);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <button
      type="button"
      className={clsx('scroll-top', { 'is-visible': visible })}
      onClick={scrollToTop}
      aria-label={t('nav.backToTop')}
      title={t('nav.backToTop')}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
    >
      <i
        className="bi bi-arrow-up"
        aria-hidden="true"
      />
    </button>
  );
}

export default ScrollToTopButton;
