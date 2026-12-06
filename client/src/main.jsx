import { StrictMode } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { LoaderProvider } from './context/LoaderContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { RatingsProvider } from './context/RatingsContext.jsx';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import 'bootstrap-icons/font/bootstrap-icons.css';
// self-hosted fonts: Lora + Noto Serif Georgian for headings,
// Manrope + Noto Sans Georgian for text (see styles/abstracts/_variables.scss)
import '@fontsource-variable/lora';
import '@fontsource-variable/lora/wght-italic.css';
import '@fontsource-variable/noto-serif-georgian';
import '@fontsource-variable/manrope';
import '@fontsource-variable/noto-sans-georgian';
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
