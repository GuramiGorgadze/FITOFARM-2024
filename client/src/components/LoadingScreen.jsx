import React from 'react';
import clsx from 'clsx';
import { useLoader } from '../context/LoaderContext';
import Logo from '../assets/logo.webp';

// Brief white screen between pages: the logo inside the green and gold rings
// of the first website.
function LoadingScreen() {
  const { loading } = useLoader();

  return (
    <div
      className={clsx('loader-screen', { 'is-visible': loading })}
      aria-hidden="true"
    >
      <span className="loader-screen__rings">
        <img
          src={Logo}
          alt=""
          width="44"
          height="44"
        />
      </span>
    </div>
  );
}

export default LoadingScreen;
