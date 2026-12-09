import { useLayoutEffect } from 'react';

// Sizes a one-line text so it is exactly as wide as a target: its own box, or
// another element (widthRef). Used for the homepage title and the tagline under
// the brand name, as on the first website. Below the smallest size, a tracked
// text closes up its letter-spacing to fit.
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

      const before = el.style.fontSize;
      el.style.letterSpacing = '';
      el.style.fontSize = `${BASE}px`;
      const natural = el.scrollWidth;
      if (!natural) {
        el.style.fontSize = before;
        return;
      }

      const size = Math.min(max, Math.max(min, (BASE * target) / natural));
      el.style.fontSize = `${Math.floor(size * 10) / 10}px`;

      // Still too wide at the smallest size (a long translation on a narrow
      // phone): close up the letter-spacing instead, never below normal.
      const over = el.scrollWidth - target;
      const tracking = parseFloat(getComputedStyle(el).letterSpacing) || 0;
      if (over > 0 && tracking > 0) {
        const characters = [...el.textContent].length || 1;
        el.style.letterSpacing = `${Math.max(0, tracking - over / characters).toFixed(2)}px`;
      }
    };

    fit();
    document.fonts?.ready.then(fit);

    // Refit when the target changes width, and when the text itself changes
    // size (its font arrives after the name's, say). Refitting is done in the
    // next frame, not inside the observer's pass, so the boxes it moves (the
    // header, the title) are measured afresh instead of being left
    // undelivered; a refit that lands on the same size changes nothing, so
    // the observer goes quiet again.
    let frame = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(fit);
    });
    const observed = widthRef?.current || el.parentElement;
    if (observed) {
      ro.observe(observed);
    }
    ro.observe(el);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
    };
  }, [min, max, ...watch]);
}

export default useFitText;
