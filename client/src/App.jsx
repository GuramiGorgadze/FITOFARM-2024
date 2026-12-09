import { Navbar, Footer, Main } from './layouts';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import {
  Home,
  About,
  Contact,
  Products,
  PrivacyPolicy,
  Terms,
  NotFound,
  ProductDashboard,
  Login,
  Ratings,
  ProductFitosed,
  ProductDiabetol,
} from './routes';
import { ScrollToTopButton, LoadingScreen, ProtectedRoute } from './components';
import { Toaster } from 'react-hot-toast';
import './styles/style.scss';
import useSeo from './hooks/useSeo';
import useUrlLanguage from './hooks/useUrlLanguage';
import useScrollTop from './hooks/useScrollTop';
import useAppScale from './hooks/useAppScale';
import useReveal from './hooks/useReveal';
import { DEFAULT_LANG, LANGS } from './seo/site';

// Every page exists once per language: Georgian at the root, the others under
// their prefix (/en/about, /ru/about, /de/about). Called as a function, not
// rendered as a component, so <Routes> sees the <Route>s themselves.
function pageRoutes() {
  return (
    <>
      <Route
        index
        element={<Home />}
      />
      <Route
        path="about"
        element={<About />}
      />
      <Route
        path="contact"
        element={<Contact />}
      />
      <Route
        path="products"
        element={<Products />}
      />
      {/* products added from the dashboard (products/:handle -> ProductSingle)
          are not published yet: only the two static product pages exist */}
      <Route
        path="products/fitosed-25ml"
        element={<ProductFitosed />}
      />
      <Route
        path="products/diabetol-1"
        element={<ProductDiabetol />}
      />
      <Route element={<ProtectedRoute />}>
        <Route
          path="admin"
          element={<ProductDashboard />}
        />
      </Route>
      <Route
        path="ratings"
        element={<Ratings />}
      />
      <Route
        path="login"
        element={<Login />}
      />
      <Route
        path="privacy-policy"
        element={<PrivacyPolicy />}
      />
      <Route
        path="terms"
        element={<Terms />}
      />
      <Route
        path="*"
        element={<NotFound />}
      />
    </>
  );
}

// /ka/about is the Georgian page, which lives at /about
function DropDefaultPrefix() {
  const { pathname, search, hash } = useLocation();
  return (
    <Navigate
      to={`${pathname.slice(DEFAULT_LANG.length + 1) || '/'}${search}${hash}`}
      replace
    />
  );
}

function App() {
  useUrlLanguage();
  useSeo();
  useScrollTop();
  useAppScale();
  useReveal();

  return (
    <>
      <Toaster
        position="bottom-center"
        containerStyle={{
          bottom: '60px',
        }}
        toastOptions={{
          duration: 3000,
          className: 'custom-toast',
          iconTheme: {
            primary: 'var(--color-primary)',
            secondary: 'var(--color-white)',
          },
        }}
      />
      <Navbar />
      <Main>
        <ScrollToTopButton />
        <Routes>
          <Route
            path={`/${DEFAULT_LANG}/*`}
            element={<DropDefaultPrefix />}
          />
          {LANGS.map((lang) => (
            <Route
              key={lang}
              path={lang === DEFAULT_LANG ? '/' : `/${lang}`}
            >
              {pageRoutes()}
            </Route>
          ))}
        </Routes>
      </Main>
      <Footer />
      <LoadingScreen />
    </>
  );
}

export default App;
