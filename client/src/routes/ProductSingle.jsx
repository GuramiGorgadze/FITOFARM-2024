import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useLoader } from '../context/LoaderContext';
import { ProductView } from '../components';
import { getProductByHandle } from '../api/api';
import NotFound from './NotFound';

// Product page for products created from the dashboard (data from the API).
function ProductSingle() {
  const { handle } = useParams();
  const { useDataLoader } = useLoader();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        setLoading(true);
        setError(null);
        // keeps the global loading screen up until the product has actually arrived
        const { data } = await useDataLoader(() => getProductByHandle(handle));
        if (!cancelled) {
          setProduct(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [handle]);

  if (loading) {
    return null; // the global loading screen is covering the page
  }

  if (error || !product) {
    return <NotFound />;
  }

  return <ProductView product={product} />;
}

export default ProductSingle;
