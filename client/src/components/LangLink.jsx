import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useLocalize } from '../hooks/useLang';

// <Link>/<NavLink> that stay in the reader's language: write the Georgian
// path ('/about') and it becomes '/en/about' on an English page.
export function LangLink({ to, ...props }) {
  const localize = useLocalize();
  return (
    <Link
      to={localize(to)}
      {...props}
    />
  );
}

export function LangNavLink({ to, ...props }) {
  const localize = useLocalize();
  return (
    <NavLink
      to={localize(to)}
      {...props}
    />
  );
}

export default LangLink;
