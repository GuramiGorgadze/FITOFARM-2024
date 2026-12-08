import { useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { localizeHref, splitLang } from '../seo/site';

// The page's language comes from its address: /en/about is English.
export function useLang() {
  const { pathname } = useLocation();
  return splitLang(pathname).lang;
}

// Turns a site path into the same path in the current language, for links
// and navigate(): '/contact' -> '/ru/contact' on a Russian page.
export function useLocalize() {
  const lang = useLang();
  return useCallback(
    (to) => {
      if (typeof to === 'string') return localizeHref(to, lang);
      if (to && typeof to.pathname === 'string') {
        return { ...to, pathname: localizeHref(to.pathname, lang) };
      }
      return to;
    },
    [lang]
  );
}

export default useLang;
