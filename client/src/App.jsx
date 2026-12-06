import { Navbar, Footer, Main } from './layouts';
import { Routes, Route } from 'react-router-dom';
import {
  Home,
  About,
  Contact,
  Products,
  ProductSingle,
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
import useDocumentTitle from './hooks/useDocumentTitle';
import useMetaDescription from './hooks/useMetaDescription';
import useOrganizationSchema from './hooks/useOrganizationSchema';
import useScrollTop from './hooks/useScrollTop';
import useAppScale from './hooks/useAppScale';

function App() {
  useDocumentTitle();
  useMetaDescription();
  useOrganizationSchema();
  useScrollTop();
  useAppScale();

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
            path="/"
            element={<Home />}
          />
          <Route
            path="/about"
            element={<About />}
          />
          <Route
            path="/contact"
            element={<Contact />}
          />
          <Route
            path="/products"
            element={<Products />}
          />
          {/* <Route
            path="/products/:handle"
            element={<ProductSingle />}
          /> */}
          <Route
            path="/products/fitosed-25ml"
            element={<ProductFitosed />}
          />
          <Route
            path="/products/diabetol-1"
            element={<ProductDiabetol />}
          />
          <Route element={<ProtectedRoute />}>
            <Route
              path="/admin"
              element={<ProductDashboard />}
            />
          </Route>
          <Route
            path="/ratings"
            element={<Ratings />}
          />
          <Route
            path="/login"
            element={<Login />}
          />
          <Route
            path="/privacy-policy"
            element={<PrivacyPolicy />}
          />
          <Route
            path="/terms"
            element={<Terms />}
          />
          <Route
            path="*"
            element={<NotFound />}
          />
        </Routes>
      </Main>
      <Footer />
      <LoadingScreen />
    </>
  );
}

export default App;
