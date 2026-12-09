import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import toast from 'react-hot-toast';
import * as api from '../api/api';
import { useLoader } from '../context/LoaderContext';
import { telHref } from '../data/contact';

const EMPTY_FORM = { name: '', email: '', subject: '', message: '' };

function Contact() {
  const { t } = useTranslation();

  const { useFakeLoader } = useLoader();
  useEffect(() => useFakeLoader(), []);

  const [formData, setFormData] = useState(EMPTY_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const phones = [t('info.phone1'), t('info.phone2')];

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
    <div className="page contact is-ground">
      <div className="contact__grid container">
        <div className="contact__intro">
          <p
            className="eyebrow"
            data-reveal
          >
            {t('nav.contact')}
          </p>
          <h1
            className="contact__title title-lg"
            data-reveal
          >
            {t('contact.title2')}
          </h1>
          <p data-reveal>{t('contact.text2')}</p>

          <ul
            className="contact__phones"
            data-reveal
          >
            {phones.map((phone) => (
              <li key={phone}>
                <a
                  className="contact__phone"
                  href={telHref(phone)}
                >
                  <span
                    className="contact__phone-icon"
                    aria-hidden="true"
                  >
                    <i className="bi bi-telephone" />
                  </span>
                  <span className="tabular">{phone}</span>
                </a>
              </li>
            ))}
          </ul>

          <h2
            className="contact__title contact__title--second title-lg"
            data-reveal
          >
            {t('contact.title1')}
          </h2>
          <p data-reveal>{t('contact.text1')}</p>
        </div>

        <div
          className="contact__card"
          data-reveal="card"
        >
          <form
            className="contact-form"
            onSubmit={handleSubmit}
            noValidate
          >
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
              className="btn contact-form__submit"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? t('contact.sending') : t('contact.button')}
            </button>

            <p className="contact-form__notice">{t('contact.warning')}</p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
