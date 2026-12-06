import React, { useEffect, useRef } from 'react';
import clsx from 'clsx';

// One shared observer for every <Reveal>: elements fade up once, the first
// time they scroll into view. Without motion (prefers-reduced-motion) the CSS
// keeps them visible from the start, so nothing depends on this firing.
let observer = null;

function getObserver() {
  if (observer || typeof IntersectionObserver === 'undefined') return observer;
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px' }
  );
  return observer;
}

function Reveal({ as: Tag = 'div', className, delay = 0, style, children, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = getObserver();
    if (!io) {
      el.classList.add('is-revealed');
      return undefined;
    }
    io.observe(el);
    return () => io.unobserve(el);
  }, []);

  return (
    <Tag
      ref={ref}
      className={clsx('reveal', className)}
      style={delay ? { ...style, '--reveal-delay': `${delay}ms` } : style}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export default Reveal;
