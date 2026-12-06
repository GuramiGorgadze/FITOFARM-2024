import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';
import * as api from '../api/api';
import { useLoader } from '../context/LoaderContext';
import { Info, PageHero, Reveal } from '../components';
import { telHref } from '../data/contact';

const EMPTY_FORM = { name: '', email: '', subject: '', message: '' };

function Contact() {
  const { t } = useTranslation();

  const { useFakeLoader } = useLoader();
  useEffect(() => useFakeLoader(), []);

  const [formData, setFormData] = useState(EMPTY_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const phones = [t('info.phone1'), t('info.phone2')];
  const email = t('info.email');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const { name, email: address, subject, message } = formData;

    if (!name.trim() || !address.trim() || !subject.trim() || !message.trim()) {
      toast.error(t('contact.toast.validationError'));
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(address.trim())) {
      toast.error(t('contact.toast.emailError'));
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting || !validate()) {
      return;
    }

    setIsSubmitting(true);
    const toastId = toast.loading(t('contact.toast.loading'), { duration: 5000 });

    try {
      await api.contact(formData);
      toast.success(t('contact.toast.success'), { id: toastId });
      setFormData(EMPTY_FORM);
    } catch (err) {
      toast.error(err.message || t('contact.toast.error'), { id: toastId });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <PageHero
        eyebrow={t('nav.contact')}
        title={t('contact.title1')}
        lead={t('contact.text1')}
        plants={['mint', 'nettle']}
      />

      <section className="section contact-page">
        <div className="contact-page__grid container">
          <Reveal
            as="aside"
            className="contact-page__aside"
          >
            <div className="call-card">
              <h2 className="title-md">{t('contact.title2')}</h2>
              <p>{t('contact.text2')}</p>
              <ul className="call-card__phones">
                {phones.map((phone) => (
                  <li key={phone}>
                    <a href={telHref(phone)}>
                      <span
                        className="call-card__icon"
                        aria-hidden="true"
                      >
                        <i className="bi bi-telephone" />
                      </span>
                      {phone}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                className="call-card__email"
                href={`mailto:${email}`}
              >
                <i
                  className="bi bi-envelope"
                  aria-hidden="true"
                />
                {email}
              </a>
            </div>

            <Info compact />
          </Reveal>

          <Reveal
            className="contact-form-card"
            delay={120}
          >
            <form
              className="contact-form"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="contact-form__row">
                <div className="contact-form__field">
                  <label htmlFor="contact-name">{t('contact.name')}</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder={t('contact.name')}
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="contact-form__field">
                  <label htmlFor="contact-email">{t('contact.email')}</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    required
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="contact-form__field">
                <label htmlFor="contact-subject">{t('contact.topic')}</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder={t('contact.topic')}
                  value={formData.subject}
                  onChange={handleChange}
                />
              </div>

              <div className="contact-form__field">
                <label htmlFor="contact-message">{t('contact.message')}</label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  placeholder={t('contact.message')}
                  value={formData.message}
                  onChange={handleChange}
                />
              </div>

              <button
                className="btn btn--primary contact-form__submit"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? t('contact.sending') : t('contact.button')}
                {!isSubmitting && (
                  <i
                    className="bi bi-send"
                    aria-hidden="true"
                  />
                )}
              </button>

              <p className="contact-form__notice">{t('contact.warning')}</p>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export default Contact;
