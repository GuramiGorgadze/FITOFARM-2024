import React from 'react';

// Titles mark the words set in the logo green with asterisks, as in
// "About *Us*" (the second colour of seo.ge's two-tone titles). Text without
// asterisks comes back unchanged.
function Accent({ children }) {
  if (typeof children !== 'string' || !children.includes('*')) return children;

  return (
    <>
      {children.split('*').map((part, i) =>
        i % 2 ? (
          <span
            className="accent"
            key={i}
          >
            {part}
          </span>
        ) : (
          part
        )
      )}
    </>
  );
}

export default Accent;
