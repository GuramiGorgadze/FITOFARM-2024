import React, { useState, useRef, useEffect, useLayoutEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import clsx from 'clsx';
import flagEN from '../assets/flags/flag-en.webp';
import flagRU from '../assets/flags/flag-ru.webp';
import flagDE from '../assets/flags/flag-de.webp';
import flagKA from '../assets/flags/flag-ka.webp';
import Logo from '../assets/logo.webp';
import useFitText from '../hooks/useFitText';
import { telHref } from '../data/contact';

const languages = [
  { code: 'ka', label: 'ქართული', flag: flagKA },
  { code: 'en', label: 'English', flag: flagEN },
  { code: 'ru', label: 'Русский', flag: flagRU },
  { code: 'de', label: 'Deutsch', flag: flagDE },
];

const LANG_OPTIONS_ID = 'navbar-language-options';
const CALL_OPTIONS_ID = 'navbar-call-options';

const NAV_LINKS = [
  { to: '/about', key: 'nav.about' },
  { to: '/products/fitosed-25ml', key: 'nav.fitosed' },
  { to: '/products/diabetol-1', key: 'nav.diabetol-1' },
  { to: '/contact', key: 'nav.contact' },
];

function Navbar() {
  const { t, i18n } = useTranslation();

  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isCallOpen, setIsCallOpen] = useState(false);
  const [currentLangCode, setCurrentLangCode] = useState(i18n.resolvedLanguage || i18n.language);
  const langRef = useRef(null);
  const callRef = useRef(null);
  const headerRef = useRef(null);
  const nameRef = useRef(null);
  const taglineRef = useRef(null);

  const phones = [t('info.phone1'), t('info.phone2')];

  useEffect(() => {
    const handleLanguageChanged = (lng) => setCurrentLangCode(lng);
    i18n.on('languageChanged', handleLanguageChanged);
    return () => i18n.off('languageChanged', handleLanguageChanged);
  }, [i18n]);

  // keep <html lang> in sync so fonts, hyphenation and screen readers follow
  useEffect(() => {
    document.documentElement.lang = currentLangCode?.split('-')[0] || 'ka';
  }, [currentLangCode]);

  const currentLanguage =
    languages.find((lang) => lang.code === currentLangCode?.split('-')[0]) || languages[0];

  // the tagline runs exactly as wide as the name above it
  useFitText(taglineRef, { widthRef: nameRef, min: 7, max: 12, watch: [currentLangCode] });

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (langRef.current && !langRef.current.contains(event.target)) {
        setIsLangOpen(false);
      }
      if (callRef.current && !callRef.current.contains(event.target)) {
        setIsCallOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsLangOpen(false);
        setIsCallOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLanguageChange = (code) => {
    i18n.changeLanguage(code);
    localStorage.setItem('lang', code);
    setIsLangOpen(false);
  };

  // Publish the header's real height (it grows to two rows on small screens)
  // so in-page anchors (#full-anotation, #ratings) can scroll to just below it.
  useLayoutEffect(() => {
    const headerEl = headerRef.current;
    if (!headerEl) {
      return undefined;
    }

    const publish = () => {
      document.documentElement.style.setProperty('--nav-offset', `${headerEl.offsetHeight}px`);
    };

    publish();

    const ro = new ResizeObserver(publish);
    ro.observe(headerEl);

    return () => ro.disconnect();
  }, []);

  return (
    <header
      className="site-header"
      ref={headerRef}
    >
      <a
        className="skip-link"
        href="#main"
      >
        {t('nav.skipToContent')}
      </a>

      <div className="site-header__bar">
        <Link
          to="/"
          className="brand"
        >
          <img
            className="brand__logo"
            src={Logo}
            alt=""
            width="44"
            height="44"
          />
          <span className="brand__text">
            <span
              className="brand__name"
              ref={nameRef}
            >
              {t('nav.title')}
              <span className="brand__year">-2024</span>
            </span>
            <span
              className="brand__tagline"
              ref={taglineRef}
              aria-hidden="true"
            >
              {t('nav.slogan')}
            </span>
          </span>
        </Link>

        <nav
          className="site-nav"
          aria-label={t('nav.menu')}
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
            >
              {t(link.key)}
            </NavLink>
          ))}
        </nav>

        <div
          className="lang"
          ref={langRef}
        >
          <button
            className="lang__trigger"
            type="button"
            aria-haspopup="true"
            aria-expanded={isLangOpen}
            aria-controls={LANG_OPTIONS_ID}
            aria-label={`${t('nav.language')}: ${currentLanguage.label}`}
            onClick={() => {
              setIsLangOpen((prev) => !prev);
              setIsCallOpen(false);
            }}
          >
            <img
              src={currentLanguage.flag}
              alt=""
              className="lang__flag"
            />
            <span className="lang__label">{currentLanguage.label}</span>
            <i
              className={clsx('bi bi-chevron-down lang__chevron', { 'is-open': isLangOpen })}
              aria-hidden="true"
            />
          </button>

          {isLangOpen && (
            <ul
              className="dropdown"
              id={LANG_OPTIONS_ID}
            >
              {languages.map((lang) => (
                <li key={lang.code}>
                  <button
                    type="button"
                    lang={lang.code}
                    className={clsx('dropdown__option', {
                      'is-active': currentLanguage.code === lang.code,
                    })}
                    aria-current={currentLanguage.code === lang.code ? 'true' : undefined}
                    onClick={() => handleLanguageChange(lang.code)}
                  >
                    <img
                      src={lang.flag}
                      alt=""
                      className="lang__flag"
                    />
                    <span>{lang.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* the green tab that hangs under the header */}
      <div
        className="call-tab"
        ref={callRef}
      >
        <button
          className="call-tab__trigger"
          type="button"
          aria-haspopup="true"
          aria-expanded={isCallOpen}
          aria-controls={CALL_OPTIONS_ID}
          onClick={() => {
            setIsCallOpen((prev) => !prev);
            setIsLangOpen(false);
          }}
        >
          <i
            className="bi bi-telephone-fill"
            aria-hidden="true"
          />
          <span>{t('nav.call')}</span>
        </button>

        {isCallOpen && (
          <ul
            className="dropdown"
            id={CALL_OPTIONS_ID}
          >
            {phones.map((phone) => (
              <li key={phone}>
                <a
                  className="dropdown__option"
                  href={telHref(phone)}
                  onClick={() => setIsCallOpen(false)}
                >
                  <i
                    className="bi bi-telephone"
                    aria-hidden="true"
                  />
                  <span className="tabular">{phone}</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </header>
  );
}

export default Navbar;
