import React, { useId } from 'react';
import clsx from 'clsx';
import logo from '../../assets/logo.webp';

const RADIUS = 76;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

// Round apothecary-style stamp: text running around the rim, the logo in the middle.
// The text ring turns slowly (paused for people who prefer reduced motion).
function Seal({ text, className }) {
  const pathId = `seal-${useId().replace(/:/g, '')}`;

  return (
    <div
      className={clsx('seal', className)}
      aria-hidden="true"
    >
      <svg
        className="seal__svg"
        viewBox="0 0 200 200"
        focusable="false"
      >
        <defs>
          <path
            id={pathId}
            d={`M100 100m-${RADIUS} 0a${RADIUS} ${RADIUS} 0 1 1 ${RADIUS * 2} 0a${RADIUS} ${RADIUS} 0 1 1 -${RADIUS * 2} 0`}
          />
        </defs>
        <circle
          className="seal__disc"
          cx="100"
          cy="100"
          r="98"
        />
        <circle
          className="seal__ring"
          cx="100"
          cy="100"
          r="60"
        />
        <g className="seal__spin">
          <text className="seal__text">
            <textPath
              href={`#${pathId}`}
              textLength={CIRCUMFERENCE - 6}
              lengthAdjust="spacingAndGlyphs"
            >
              {text}
            </textPath>
          </text>
        </g>
        <image
          href={logo}
          x="72"
          y="72"
          width="56"
          height="56"
        />
      </svg>
    </div>
  );
}

export default Seal;
