import React from 'react';
import clsx from 'clsx';

// Small leaf glyph used as a bullet / accent next to labels.
function LeafIcon({ className }) {
  return (
    <svg
      className={clsx('leaf-icon', className)}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M4.5 19.5C4 12 8.5 5.2 19.8 4.2c.6 10.6-5.6 15.9-13.4 15.8"
        fill="currentColor"
        opacity="0.22"
      />
      <path
        d="M4.5 19.5C4 12 8.5 5.2 19.8 4.2c.6 10.6-5.6 15.9-13.4 15.8M4 20l8.6-8.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default LeafIcon;
