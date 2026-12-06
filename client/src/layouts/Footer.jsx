import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import Logo from '../assets/logo.webp';
import { RatingBadge } from '../components';
import { Mountains } from '../components/art';
import { useRatings } from '../context/RatingsContext';
import { OFFICES, telHref } from '../data/contact';

const SOCIALS = [
  { label: 'Facebook', icon: 'bi-facebook', href: 'https://www.facebook.com/' },
  { label: 'Instagram', icon: 'bi-instagram', href: 'https://www.instagram.com/' },
  { label: 'LinkedIn', icon: 'bi-linkedin', href: 'https://www.linkedin.com/' },
];

function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();
  const phones = [t('info.phone1'), t('info.phone2')];
  const email = t('info.email');
  const { siteSummary } = useRatings();

  return (
    <footer className="site-footer">
      <Mountains className="site-footer__ridge" />

      <div className="site-footer__body">
        <div className="site-footer__grid container">
          <div className="site-footer__brand">
            <Link
              to="/"
              className="site-footer__wordmark"
            >
              <img
                src={Logo}
                alt={t('info.logoAlt')}
                width="52"
                height="52"
                loading="lazy"
              />
              <span>
                {t('nav.title')}
                <span className="site-footer__year">-2024</span>
              </span>
            </Link>

            <p className="site-footer__slogan">{t('footer.slogan')}</p>

            <RatingBadge
              summary={siteSummary}
              to="/ratings"
              variant="footer"
            />

            <ul
              className="site-footer__socials"
              aria-label={t('footer.followTitle')}
            >
              {SOCIALS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                  >
                    <i
                      className={`bi ${social.icon}`}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav
            className="site-footer__col"
            aria-labelledby="footer-products"
          >
            <h2 id="footer-products">{t('nav.products')}</h2>
            <ul>
              <li>
                <Link to="/products/fitosed-25ml">{t('nav.fitosed')}</Link>
              </li>
              <li>
                <Link to="/products/diabetol-1">{t('nav.diabetol-1')}</Link>
              </li>
              <li>
                <Link to="/ratings">{t('ratings.title')}</Link>
              </li>
              <li>
                <Link to="/about">{t('nav.about')}</Link>
              </li>
            </ul>
          </nav>

          <div className="site-footer__col site-footer__col--contact">
            <h2>{t('footer.infoTitle')}</h2>
            <ul>
              {OFFICES.map((office) => (
                <li key={office.titleKey}>
                  <a
                    href={office.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i
                      className="bi bi-geo-alt"
                      aria-hidden="true"
                    />
                    <span>{t(office.addressKey)}</span>
                  </a>
                </li>
              ))}
              {phones.map((phone) => (
                <li key={phone}>
                  <a href={telHref(phone)}>
                    <i
                      className="bi bi-telephone"
                      aria-hidden="true"
                    />
                    <span>{phone}</span>
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${email}`}>
                  <i
                    className="bi bi-envelope"
                    aria-hidden="true"
                  />
                  <span>{email}</span>
                </a>
              </li>
            </ul>
          </div>

          <nav
            className="site-footer__col"
            aria-labelledby="footer-legal"
          >
            <h2 id="footer-legal">{t('footer.legalTitle')}</h2>
            <ul>
              <li>
                <Link to="/contact">{t('footer.contact')}</Link>
              </li>
              <li>
                <Link to="/privacy-policy">{t('footer.privacyPolicy')}</Link>
              </li>
              <li>
                <Link to="/terms">{t('footer.terms')}</Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="site-footer__bottom container">
          <p>{t('footer.copyright', { year })}</p>
          <p className="site-footer__credit">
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
      </div>
    </footer>
  );
}

export default Footer;
