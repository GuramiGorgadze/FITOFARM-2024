import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { splitLang } from '../seo/site';

// A new page starts at the top, unless the address names an anchor
// ("Where to buy" -> /products/fitosed-25ml#buy): then it lands there once the
// page has rendered and the loading screen has lifted. Switching language
// keeps the reader where they were: it is the same page.
const ANCHOR_DELAY = 400;

const useScrollTop = () => {
  const { pathname, hash } = useLocation();
  const page = splitLang(pathname).path;
  const previousPage = useRef(page);

  useEffect(() => {
    const samePage = previousPage.current === page;
    previousPage.current = page;

    if (!hash) {
      if (!samePage) window.scrollTo({ top: 0, behavior: 'smooth' });
      return undefined;
    }

    const timer = setTimeout(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    }, ANCHOR_DELAY);

    return () => clearTimeout(timer);
  }, [page, pathname, hash]);
};

export default useScrollTop;
