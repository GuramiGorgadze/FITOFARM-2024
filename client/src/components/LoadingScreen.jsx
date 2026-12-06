import React from 'react';
import clsx from 'clsx';
import { useLoader } from '../context/LoaderContext';
import Logo from '../assets/logo.webp';

// A short paper "curtain" between pages: it appears at once and lifts gently.
function LoadingScreen() {
  const { loading } = useLoader();

  return (
    <div
      className={clsx('loader-screen', { 'is-visible': loading })}
      aria-hidden="true"
    >
      <div className="loader-screen__mark">
        <svg
          className="loader-screen__ring"
          viewBox="0 0 100 100"
          focusable="false"
        >
          <circle
            className="loader-screen__track"
            cx="50"
            cy="50"
            r="46"
          />
          <circle
            className="loader-screen__arc"
            cx="50"
            cy="50"
            r="46"
            pathLength="100"
          />
        </svg>
        <img
          src={Logo}
          alt=""
          width="56"
          height="56"
        />
      </div>
    </div>
  );
}

export default LoadingScreen;
