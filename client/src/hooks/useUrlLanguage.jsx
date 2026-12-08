import { useLayoutEffect } from 'react';
import { useTranslation } from 'react-i18next';
import useLang from './useLang';

// Switches i18next to the language in the address. A layout effect, so the
// page never paints in the previous language after a switch or a Back.
function useUrlLanguage() {
  const lang = useLang();
  const { i18n } = useTranslation();

  useLayoutEffect(() => {
    if (i18n.language !== lang) {
      i18n.changeLanguage(lang);
    }
  }, [i18n, lang]);
}

export default useUrlLanguage;
