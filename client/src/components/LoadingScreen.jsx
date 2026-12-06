import React from 'react';
import clsx from 'clsx';
import { useLoader } from '../context/LoaderContext';
import Logo from '../assets/logo.webp';

// Brief white screen between pages: the logo over a thin progress line.
function LoadingScreen() {
  const { loading } = useLoader();

  return (
    <div
      className={clsx('loader-screen', { 'is-visible': loading })}
      aria-hidden="true"
    >
      <div className="loader-screen__mark">
        <img
          src={Logo}
          alt=""
          width="56"
          height="56"
        />
        <span className="loader-screen__bar" />
      </div>
    </div>
  );
}

export default LoadingScreen;
