import { useLayoutEffect } from 'react';

// Sizes a one-line text so it is exactly as wide as a target: its own box, or
// another element (widthRef). Used for the homepage title and the tagline under
// the brand name, as on the first website.
//   min / max: font-size limits in px
//   watch:     values that change the text (language, content)
function useFitText(ref, { widthRef, min = 0, max = Infinity, watch = [] } = {}) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) {
      return undefined;
    }

    const BASE = 100;

    const fit = () => {
      const target = widthRef?.current
        ? widthRef.current.getBoundingClientRect().width
        : el.parentElement?.getBoundingClientRect().width;
      if (!target) {
        return;
      }

      el.style.fontSize = `${BASE}px`;
      const natural = el.scrollWidth;
      if (!natural) {
        return;
      }

      const size = Math.min(max, Math.max(min, (BASE * target) / natural));
      el.style.fontSize = `${Math.floor(size * 10) / 10}px`;
    };

    fit();
    document.fonts?.ready.then(fit);

    const observed = widthRef?.current || el.parentElement;
    const ro = new ResizeObserver(fit);
    if (observed) {
      ro.observe(observed);
    }

    return () => ro.disconnect();
  }, [min, max, ...watch]);
}

export default useFitText;
