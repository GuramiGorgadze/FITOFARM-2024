import React, { useId } from 'react';
import clsx from 'clsx';
import logo from '../../assets/logo.webp';

// Illustrated amber dropper bottle, used when a product has no photo yet.
// The label carries the product name, so it works for any product.
function Bottle({ name = '', volume = '', brand = 'FITOFARM-2024', className }) {
  const uid = useId().replace(/:/g, '');
  const glass = `bottle-glass-${uid}`;
  const shine = `bottle-shine-${uid}`;
  const cap = `bottle-cap-${uid}`;

  // shrink long names so they always fit on the 88-unit-wide label
  // (Georgian letters and Latin capitals run about 0.74em wide)
  const nameSize = Math.min(14, 76 / (Math.max(name.length, 1) * 0.74));

  return (
    <svg
      className={clsx('bottle', className)}
      viewBox="0 0 160 300"
      role="img"
      aria-label={name}
    >
      <defs>
        <linearGradient
          id={glass}
          x1="0"
          x2="1"
        >
          <stop
            offset="0"
            stopColor="#3a1b05"
          />
          <stop
            offset="0.28"
            stopColor="#7a4210"
          />
          <stop
            offset="0.55"
            stopColor="#5c300a"
          />
          <stop
            offset="1"
            stopColor="#2c1404"
          />
        </linearGradient>
        <linearGradient
          id={shine}
          x1="0"
          x2="0"
          y1="0"
          y2="1"
        >
          <stop
            offset="0"
            stopColor="#fff"
            stopOpacity="0.5"
          />
          <stop
            offset="1"
            stopColor="#fff"
            stopOpacity="0"
          />
        </linearGradient>
        <linearGradient
          id={cap}
          x1="0"
          x2="1"
        >
          <stop
            offset="0"
            stopColor="#e9e5dc"
          />
          <stop
            offset="0.4"
            stopColor="#ffffff"
          />
          <stop
            offset="1"
            stopColor="#d9d4c8"
          />
        </linearGradient>
      </defs>

      {/* soft contact shadow */}
      <ellipse
        cx="80"
        cy="290"
        rx="58"
        ry="6"
        fill="#1d2a22"
        opacity="0.14"
      />

      {/* white dropper nozzle + ribbed screw cap, as on the real bottle */}
      <path
        d="M59 56 72 17c3-9 13-9 16 0l13 39z"
        fill={`url(#${cap})`}
        stroke="#cfc9bc"
        strokeWidth="1"
      />
      <rect
        x="55"
        y="52"
        width="50"
        height="8"
        rx="3"
        fill={`url(#${cap})`}
        stroke="#cfc9bc"
        strokeWidth="1"
      />
      <rect
        x="50"
        y="59"
        width="60"
        height="36"
        rx="5"
        fill={`url(#${cap})`}
        stroke="#cfc9bc"
        strokeWidth="1"
      />
      <path
        d="M57 63v28M63 63v28M69 63v28M75 63v28M81 63v28M87 63v28M93 63v28M99 63v28M105 63v28"
        stroke="#1d2a22"
        strokeOpacity="0.07"
        strokeWidth="2"
      />

      {/* amber glass */}
      <path
        d="M62 94h36v8c18 2 32 10 32 26v138c0 10-7 18-17 18H47c-10 0-17-8-17-18V128c0-16 14-24 32-26z"
        fill={`url(#${glass})`}
      />
      <path
        d="M40 130c0-10 6-16 15-19v160c-9-2-15-7-15-15z"
        fill={`url(#${shine})`}
        opacity="0.55"
      />
      <rect
        x="118"
        y="138"
        width="4"
        height="110"
        rx="2"
        fill="#fff"
        opacity="0.12"
      />

      {/* label */}
      <rect
        x="36"
        y="148"
        width="88"
        height="110"
        rx="3"
        fill="#fbf8f1"
      />
      <rect
        x="36"
        y="234"
        width="88"
        height="24"
        rx="0"
        fill="#1f4d36"
      />
      <image
        href={logo}
        x="66"
        y="156"
        width="28"
        height="28"
      />
      <text
        className="bottle__name"
        x="80"
        y="207"
        textAnchor="middle"
        fontSize={nameSize}
      >
        {name}
      </text>
      {volume && (
        <text
          className="bottle__volume"
          x="80"
          y="224"
          textAnchor="middle"
        >
          {volume}
        </text>
      )}
      <text
        className="bottle__brand"
        x="80"
        y="249"
        textAnchor="middle"
      >
        {brand}
      </text>
    </svg>
  );
}

export default Bottle;
