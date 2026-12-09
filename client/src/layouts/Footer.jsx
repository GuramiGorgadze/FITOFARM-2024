import React from 'react';
import { useTranslation } from 'react-i18next';
import Logo from '../assets/logo.webp';
import { RatingBadge, LangLink } from '../components';
import { useRatings } from '../context/RatingsContext';
import { OFFICES, telHref } from '../data/contact';

// The company's social pages are not set up yet: these point to the networks'
// home pages until the real addresses are known.
const SOCIALS = [
  { label: 'Facebook', icon: 'bi-facebook', href: 'https://www.facebook.com/' },
  { label: 'LinkedIn', icon: 'bi-linkedin', href: 'https://www.linkedin.com/' },
  { label: 'Instagram', icon: 'bi-instagram', href: 'https://www.instagram.com/' },
];

function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();
  const phones = [t('info.phone1'), t('info.phone2')];
  const email = t('info.email');
  const { siteSummary } = useRatings();

  const phoneLinks = phones.map((phone) => (
    <li key={phone}>
      <a
        className="site-footer__link"
        href={telHref(phone)}
      >
        <i
          className="bi bi-telephone"
          aria-hidden="true"
        />
        <span className="tabular">{phone}</span>
      </a>
    </li>
  ));

  return (
    <footer className="site-footer is-mint">
      <div className="site-footer__grid container">
        <nav
          className="site-footer__col"
          aria-labelledby="footer-legal"
        >
          <h2
            id="footer-legal"
            className="site-footer__title"
          >
            {t('footer.legalTitle')}
          </h2>
          <ul>
            <li>
              <LangLink
                className="site-footer__link"
                to="/privacy-policy"
              >
                {t('footer.privacyPolicy')}
              </LangLink>
            </li>
            <li>
              <LangLink
                className="site-footer__link"
                to="/terms"
              >
                {t('footer.terms')}
              </LangLink>
            </li>
          </ul>
        </nav>

        <div className="site-footer__col">
          <h2 className="site-footer__title">{t('footer.followTitle')}</h2>
          <ul>
            {SOCIALS.map((social) => (
              <li key={social.label}>
                <a
                  className="site-footer__link site-footer__link--social"
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i
                    className={`bi ${social.icon}`}
                    aria-hidden="true"
                  />
                  <span>{social.label}</span>
                  <span className="sr-only">{t('productSingle.opensInNewTab')}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="site-footer__col">
          <h2 className="site-footer__title">{t('footer.contactTitle')}</h2>
          <ul>
            <li>
              <LangLink
                className="site-footer__link"
                to="/contact"
              >
                {t('footer.contact')}
              </LangLink>
            </li>
            {phoneLinks}
          </ul>
        </div>

        <div className="site-footer__col">
          <h2 className="site-footer__title">{t('footer.infoTitle')}</h2>
          <ul>
            {OFFICES.map((office) => (
              <li key={office.kind}>
                <a
                  className="site-footer__link"
                  href={office.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i
                    className="bi bi-geo-alt"
                    aria-hidden="true"
                  />
                  <span>{t(office.addressKey)}</span>
                  <span className="sr-only">{t('productSingle.opensInNewTab')}</span>
                </a>
              </li>
            ))}
            {phoneLinks}
            <li>
              <a
                className="site-footer__link"
                href={`mailto:${email}`}
              >
                <i
                  className="bi bi-envelope"
                  aria-hidden="true"
                />
                <span>{email}</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="site-footer__brand">
          <LangLink
            to="/"
            className="site-footer__wordmark"
          >
            <img
              src={Logo}
              alt=""
              width="48"
              height="48"
              loading="lazy"
            />
            <span>
              {t('nav.title')}
              <span className="site-footer__year">-2024</span>
            </span>
          </LangLink>
          <RatingBadge
            summary={siteSummary}
            to="/ratings"
            variant="footer"
          />
          <p className="site-footer__slogan">{t('footer.slogan')}</p>
        </div>
      </div>

      <div className="site-footer__bottom container">
        <span
          className="gold-bar gold-bar--center"
          aria-hidden="true"
        />
        <p>{t('footer.copyright', { year })}</p>
        <p>
          <i
            className="bi bi-code-slash"
            aria-hidden="true"
          />{' '}
          {t('footer.createdBy')}{' '}
          <a
            href="https://linktr.ee/gurami.gorgadze"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('footer.name')}
          </a>
          {t('footer.tail') ? ` ${t('footer.tail')}` : ''}
        </p>
      </div>
    </footer>
  );
}

export default Footer;
