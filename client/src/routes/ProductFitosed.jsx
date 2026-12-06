import React, { useEffect } from 'react';
import { useLoader } from '../context/LoaderContext';
import { ProductView } from '../components';
import fitosed from '../data/products/fitosed';

function ProductFitosed() {
  const { useFakeLoader } = useLoader();
  useEffect(() => useFakeLoader(), []);

  return <ProductView product={fitosed} />;
}

export default ProductFitosed;
