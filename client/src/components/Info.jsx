import React from 'react';
import { useTranslation } from 'react-i18next';
import LangLink from './LangLink';
import Logo from '../assets/logo.webp';
import { OFFICES, telHref } from '../data/contact';

// Office and production addresses, each linked to the map.
export function AddressList() {
  const { t } = useTranslation();

  return (
    <ul className="address-list">
      {OFFICES.map((office) => (
        <li
          className="address"
          key={office.kind}
        >
          <i
            className="bi bi-geo-alt address__icon"
            aria-hidden="true"
          />
          <div>
            <p className="address__title">{t(office.titleKey)}</p>
            <a
              className="address__line"
              href={office.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t(office.addressKey)}
              <span className="sr-only"> {t('productSingle.opensInNewTab')}</span>
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
}

// The deep green band at the end of the homepage: addresses, phones and
// e-mail on the left, the logo and name on the right.
function Info() {
  const { t } = useTranslation();
  const phones = [t('info.phone1'), t('info.phone2')];
  const email = t('info.email');

  return (
    <section
      className="contact-band is-inverse"
      aria-label={t('footer.infoTitle')}
    >
      <div className="contact-band__inner container">
        <div
          className="contact-band__details"
          data-reveal
        >
          <AddressList />

          <ul className="contact-band__links">
            {phones.map((phone) => (
              <li key={phone}>
                <a href={telHref(phone)}>
                  <i
                    className="bi bi-telephone"
                    aria-hidden="true"
                  />
                  <span className="tabular">{phone}</span>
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

        <LangLink
          to="/"
          className="contact-band__brand"
          data-reveal
        >
          <img
            src={Logo}
            alt=""
            width="72"
            height="72"
            loading="lazy"
          />
          <span>
            {t('nav.title')}
            <span className="contact-band__year">-2024</span>
          </span>
        </LangLink>
      </div>
    </section>
  );
}

export default Info;
