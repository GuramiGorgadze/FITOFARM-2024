import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ProductCard, Disclaimer, PageHero } from '../components';
import { useLoader } from '../context/LoaderContext';
import { getProducts } from '../api/api';
import { STATIC_PRODUCTS } from '../data/products';
import useProductRatingSummaries from '../hooks/useProductRatingSummaries';

// Our own products come first; anything else published from the dashboard
// follows. If the API is unreachable the static products are still listed.
function mergeProducts(apiProducts = []) {
  const known = new Set(STATIC_PRODUCTS.map((product) => product.handle));
  return [...STATIC_PRODUCTS, ...apiProducts.filter((product) => !known.has(product.handle))];
}

const Products = () => {
  const { t } = useTranslation();
  const { useDataLoader } = useLoader();

  const [products, setProducts] = useState(STATIC_PRODUCTS);
  const ratings = useProductRatingSummaries();

  useEffect(() => {
    let active = true;

    useDataLoader(getProducts)
      .then((res) => {
        if (active && Array.isArray(res?.data)) {
          setProducts(mergeProducts(res.data));
        }
      })
      .catch(() => {
        // API unavailable: the static catalogue is already shown
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <PageHero
        kicker={t('home.eyebrow')}
        title={t('products.title')}
        lead={t('home.text2')}
      />

      <section className="section products-page">
        <div className="product-list container">
          {products.map((product) => (
            <ProductCard
              key={product._id || product.handle}
              product={product}
              rating={ratings[product.handle]}
              headingLevel={2}
            />
          ))}
        </div>
      </section>

      <Disclaimer />
    </>
  );
};

export default Products;
