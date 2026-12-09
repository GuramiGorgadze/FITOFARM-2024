import React, { useState, useRef, useEffect, useLayoutEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import clsx from 'clsx';
import flagEN from '../assets/flags/flag-en.webp';
import flagRU from '../assets/flags/flag-ru.webp';
import flagDE from '../assets/flags/flag-de.webp';
import flagKA from '../assets/flags/flag-ka.webp';
import Logo from '../assets/logo.webp';
import useFitText from '../hooks/useFitText';
import { telHref } from '../data/contact';
import { LangLink, LangNavLink } from '../components';
import useLang from '../hooks/useLang';
import { localizePath, splitLang } from '../seo/site';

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
  const { t } = useTranslation();
  const { pathname, search, hash } = useLocation();
  const currentLangCode = useLang();

  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isCallOpen, setIsCallOpen] = useState(false);
  const langRef = useRef(null);
  const callRef = useRef(null);
  const headerRef = useRef(null);
  const nameRef = useRef(null);
  const taglineRef = useRef(null);

  const phones = [t('info.phone1'), t('info.phone2')];

  const currentLanguage = languages.find((lang) => lang.code === currentLangCode) || languages[0];

  // the same page in another language: /about -> /en/about, #anchors kept
  const { path: pagePath } = splitLang(pathname);
  const hrefIn = (code) => `${localizePath(pagePath, code)}${search}${hash}`;

  // the tagline runs exactly as wide as the name above it
  useFitText(taglineRef, { widthRef: nameRef, min: 7, max: 13, watch: [currentLangCode] });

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
        <LangLink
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
        </LangLink>

        <nav
          className="site-nav"
          aria-label={t('nav.menu')}
        >
          {NAV_LINKS.map((link) => (
            <LangNavLink
              key={link.to}
              to={link.to}
            >
              {t(link.key)}
            </LangNavLink>
          ))}
        </nav>

        <div
          className="lang"
          ref={langRef}
        >
          {/* wide screens: the four languages side by side, the current one
              on a green pill that slides across when the language changes */}
          <nav
            className="lang-switch"
            aria-label={t('nav.language')}
            style={{ '--lang-index': languages.indexOf(currentLanguage) }}
          >
            {languages.map((lang) => (
              <Link
                key={lang.code}
                to={hrefIn(lang.code)}
                lang={lang.code}
                hrefLang={lang.code}
                className={clsx('lang-switch__option', {
                  'is-active': currentLanguage.code === lang.code,
                })}
                aria-current={currentLanguage.code === lang.code ? 'true' : undefined}
              >
                <span aria-hidden="true">{lang.code.toUpperCase()}</span>
                <span className="sr-only">{lang.label}</span>
              </Link>
            ))}
          </nav>

          {/* phones and tablets: the flag pill opens the list */}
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
                  <Link
                    to={hrefIn(lang.code)}
                    lang={lang.code}
                    hrefLang={lang.code}
                    className={clsx('dropdown__option', {
                      'is-active': currentLanguage.code === lang.code,
                    })}
                    aria-current={currentLanguage.code === lang.code ? 'true' : undefined}
                    onClick={() => setIsLangOpen(false)}
                  >
                    <img
                      src={lang.flag}
                      alt=""
                      className="lang__flag"
                    />
                    <span>{lang.label}</span>
                  </Link>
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
