import React from 'react';
import clsx from 'clsx';
import { BOTANICALS, BOTANICAL_VIEWBOX } from './botanicals';

// Herbarium-style line drawing of one of the herbs used in our products.
//   name: 'mint' | 'valerian' | 'hawthorn' | 'bay' | 'blueberry' | 'nettle'
// Purely decorative: hidden from assistive technology.
function Botanical({ name, className }) {
  const plant = BOTANICALS[name];
  if (!plant) return null;

  const twigs = [plant.twigs, plant.twigs2, plant.rays].filter(Boolean).join('');

  return (
    <svg
      className={clsx('botanical', `botanical--${name}`, className)}
      viewBox={BOTANICAL_VIEWBOX}
      aria-hidden="true"
      focusable="false"
    >
      <g className="botanical__lines">
        <path d={plant.stem} />
        {twigs && <path d={twigs} />}
        {plant.leaves.map((d, i) => (
          <path
            key={i}
            className="botanical__leaf"
            d={d}
          />
        ))}
        <path
          className="botanical__veins"
          d={plant.veins}
        />
      </g>
      {plant.berries?.map((b, i) => (
        <circle
          key={i}
          className="botanical__berry"
          cx={b.cx}
          cy={b.cy}
          r={b.r}
        />
      ))}
      {plant.flowers?.map((f, i) => (
        <circle
          key={i}
          className="botanical__flower"
          cx={f.cx}
          cy={f.cy}
          r={f.r}
        />
      ))}
    </svg>
  );
}

export default Botanical;
