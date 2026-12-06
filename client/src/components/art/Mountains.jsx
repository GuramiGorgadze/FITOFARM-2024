import React from 'react';
import clsx from 'clsx';
import { RIDGES } from './ridges';

// Three layered ridgelines of the highlands where the products are made.
// Colours come from CSS custom properties on the element:
//   --ridge-far, --ridge-mid, --ridge-near
// so the front layer can match the section that follows it.
function Mountains({ className, flip = false }) {
  return (
    <svg
      className={clsx('mountains', flip && 'mountains--flip', className)}
      viewBox="0 0 1440 220"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        className="mountains__far"
        d={RIDGES.far}
      />
      <path
        className="mountains__mid"
        d={RIDGES.mid}
      />
      <path
        className="mountains__near"
        d={RIDGES.near}
      />
    </svg>
  );
}

export default Mountains;
