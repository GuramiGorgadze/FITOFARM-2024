import { StrictMode } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { LoaderProvider } from './context/LoaderContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { RatingsProvider } from './context/RatingsContext.jsx';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import 'bootstrap-icons/font/bootstrap-icons.css';
// Fonts (TBC Contractica, and Onest for Cyrillic) are self-hosted in
// public/fonts and declared in styles/base/_fonts.scss.
import './language/i18n';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <AuthProvider>
        <LoaderProvider>
          <RatingsProvider>
            <App />
          </RatingsProvider>
        </LoaderProvider>
      </AuthProvider>
    </Router>
  </StrictMode>
);
