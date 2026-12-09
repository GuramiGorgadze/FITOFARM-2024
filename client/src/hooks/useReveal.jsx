import { useLayoutEffect, useRef } from 'react';
import { useLoader } from '../context/LoaderContext';

// Scroll reveals. Elements marked data-reveal ("", "card", "photo" or "line",
// see styles/base/_motion.scss) rise into place the first time they come into
// view, and whatever arrives together follows in reading order. Nothing moves
// while the loading screen is up, and nothing is hidden at all when the reader
// prefers reduced motion or the browser has no IntersectionObserver.
//
// The state lives in data-revealed (the place in the queue), an attribute
// React does not manage, so a re-render cannot undo a reveal.
const SELECTOR = '[data-reveal]:not([data-revealed])';
const MAX_STEP = 8;
const SAME_ROW = 24; // px: blocks whose tops are this close count as one row

function reveal(elements) {
  elements
    .filter((el) => el.isConnected)
    .map((el) => ({ el, box: el.getBoundingClientRect() }))
    .sort((a, b) =>
      Math.abs(a.box.top - b.box.top) > SAME_ROW ? a.box.top - b.box.top : a.box.left - b.box.left
    )
    .forEach(({ el }, step) => {
      el.dataset.revealed = String(Math.min(step, MAX_STEP));
    });
}

function useReveal() {
  const { loading } = useLoader();
  const loadingRef = useRef(loading);
  const waiting = useRef([]);

  // a layout effect: the class is on <html> before the first paint, so no
  // block shows and then hides again
  useLayoutEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!('IntersectionObserver' in window) || reduce.matches) return undefined;

    root.classList.add('has-reveal');

    const io = new IntersectionObserver(
      (entries) => {
        const shown = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target);
        if (!shown.length) return;
        shown.forEach((el) => io.unobserve(el));
        if (loadingRef.current) waiting.current.push(...shown);
        else reveal(shown);
      },
      // a block counts as seen once its top is a little way into the window;
      // threshold 0, so a block taller than the window is seen too
      { rootMargin: '0px 0px -6% 0px', threshold: 0 }
    );

    const each = (node, fn) => {
      if (node.nodeType !== Node.ELEMENT_NODE) return;
      if (node.matches(SELECTOR)) fn(node);
      node.querySelectorAll(SELECTOR).forEach(fn);
    };

    each(document.body, (el) => io.observe(el));
    const mo = new MutationObserver((records) =>
      records.forEach((record) => {
        record.addedNodes.forEach((node) => each(node, (el) => io.observe(el)));
        record.removedNodes.forEach((node) => each(node, (el) => io.unobserve(el)));
      })
    );
    mo.observe(document.body, { childList: true, subtree: true });

    // reduced motion switched on during the visit: show everything as it is
    const stop = () => {
      if (reduce.matches) root.classList.remove('has-reveal');
    };
    reduce.addEventListener('change', stop);

    return () => {
      io.disconnect();
      mo.disconnect();
      reduce.removeEventListener('change', stop);
      root.classList.remove('has-reveal');
    };
  }, []);

  // what came into view behind the loading screen moves once it has lifted
  useLayoutEffect(() => {
    loadingRef.current = loading;
    if (!loading && waiting.current.length) {
      reveal(waiting.current);
      waiting.current = [];
    }
  }, [loading]);
}

export default useReveal;
