import React from 'react';
import { useTranslation } from 'react-i18next';
import { OFFICES, telHref } from '../data/contact';

// Office and production addresses, each linked to the map.
export function AddressList() {
  const { t } = useTranslation();

  return (
    <dl className="address-list">
      {OFFICES.map((office) => (
        <div key={office.kind}>
          <dt>{t(office.kind === 'office' ? 'info.officeLabel' : 'info.productionLabel')}</dt>
          <dd>
            <a
              href={office.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t(office.addressKey)}
              <span className="sr-only"> {t('productSingle.opensInNewTab')}</span>
            </a>
          </dd>
        </div>
      ))}
    </dl>
  );
}

// "Call us" band: the two phone lines set large, e-mail and addresses.
function Info() {
  const { t } = useTranslation();
  const phones = [t('info.phone1'), t('info.phone2')];
  const email = t('info.email');

  return (
    <section
      className="section contact-band is-brand"
      aria-labelledby="contact-band-title"
    >
      <div className="contact-band__grid container">
        <div className="contact-band__intro">
          <h2
            id="contact-band-title"
            className="title-lg"
          >
            {t('contact.title2')}
          </h2>
          <p>{t('contact.text2')}</p>
        </div>

        <div className="contact-band__details">
          <ul className="phone-list">
            {phones.map((phone) => (
              <li key={phone}>
                <a href={telHref(phone)}>{phone}</a>
              </li>
            ))}
          </ul>
          <a
            className="contact-band__email"
            href={`mailto:${email}`}
          >
            {email}
          </a>
          <AddressList />
        </div>
      </div>
    </section>
  );
}

export default Info;
