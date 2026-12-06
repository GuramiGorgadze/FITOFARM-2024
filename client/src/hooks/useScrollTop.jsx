import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// A new page starts at the top, unless the address names an anchor
// ("Where to buy" -> /products/fitosed-25ml#buy): then it lands there once the
// page has rendered and the loading screen has lifted.
const ANCHOR_DELAY = 400;

const useScrollTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return undefined;
    }

    const timer = setTimeout(() => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    }, ANCHOR_DELAY);

    return () => clearTimeout(timer);
  }, [pathname, hash]);
};

export default useScrollTop;
