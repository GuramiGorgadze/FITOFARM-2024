import React from 'react';

// id + tabIndex: target of the "skip to content" link in the header
const Main = (props) => (
  <main
    id="main"
    tabIndex={-1}
  >
    {props.children}
  </main>
);

export default Main;
