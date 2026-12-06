import React from 'react';
import { useTranslation } from 'react-i18next';
import clsx from 'clsx';
import { OFFICES, telHref } from '../data/contact';
import Reveal from './Reveal';

// Where to find us: office, production site and direct lines.
//   compact: addresses only, without section padding (used next to the
//            phone numbers on the contact page)
function Info({ compact = false }) {
  const { t } = useTranslation();
  const phones = [t('info.phone1'), t('info.phone2')];
  const email = t('info.email');

  return (
    <section
      className={clsx('contact-band', { section: !compact, 'contact-band--compact': compact })}
      aria-label={t('footer.infoTitle')}
    >
      <div className={clsx({ container: !compact })}>
        <Reveal className="contact-band__grid">
          {OFFICES.map((office) => (
            <div
              className="contact-band__item"
              key={office.kind}
            >
              <span
                className="contact-band__icon"
                aria-hidden="true"
              >
                <i className={clsx('bi', office.kind === 'office' ? 'bi-building' : 'bi-tree')} />
              </span>
              <div>
                <p className="contact-band__label">
                  {t(office.kind === 'office' ? 'info.officeLabel' : 'info.productionLabel')}
                </p>
                <a
                  className="contact-band__value"
                  href={office.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t(office.addressKey)}
                  <i
                    className="bi bi-arrow-up-right"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          ))}

          {!compact && (
            <div className="contact-band__item">
              <span
                className="contact-band__icon"
                aria-hidden="true"
              >
                <i className="bi bi-telephone" />
              </span>
              <div>
                <p className="contact-band__label">{t('contact.title2')}</p>
                {phones.map((phone) => (
                  <a
                    className="contact-band__value"
                    href={telHref(phone)}
                    key={phone}
                  >
                    {phone}
                  </a>
                ))}
                <a
                  className="contact-band__value contact-band__value--email"
                  href={`mailto:${email}`}
                >
                  {email}
                </a>
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}

export default Info;
