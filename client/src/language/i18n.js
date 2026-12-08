import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import ru from './locales/ru.json';
import de from './locales/de.json';
import ka from './locales/ka.json';
import { DEFAULT_LANG, splitLang } from '../seo/site';

// The language is part of the address (/en/…, /ru/…, /de/…; Georgian at the
// root). The first render reads it from there; after that useUrlLanguage
// follows the address as the reader navigates.
const initialLanguage = splitLang(window.location.pathname).lang;

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    ru: { translation: ru },
    de: { translation: de },
    ka: { translation: ka },
  },
  lng: initialLanguage,
  fallbackLng: DEFAULT_LANG,
  supportedLngs: ['ka', 'en', 'ru', 'de'],
  interpolation: {
    escapeValue: false,
  },
});

// keep <html lang> in sync so fonts, hyphenation and screen readers follow
document.documentElement.lang = initialLanguage;
i18n.on('languageChanged', (lng) => {
  document.documentElement.lang = lng;
});

export default i18n;
