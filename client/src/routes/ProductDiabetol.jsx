import React, { useEffect } from 'react';
import { useLoader } from '../context/LoaderContext';
import { ProductView } from '../components';
import diabetol from '../data/products/diabetol';

function ProductDiabetol() {
  const { useFakeLoader } = useLoader();
  useEffect(() => useFakeLoader(), []);

  return <ProductView product={diabetol} />;
}

export default ProductDiabetol;
