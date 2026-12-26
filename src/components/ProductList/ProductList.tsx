import { useEffect } from 'react';
import { ProductCard } from '../ProductCard/ProductCard';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { loadProducts } from '../../store/slices/productsSlice';

export function ProductList() {
  const dispatch = useAppDispatch();
  const { items, status, error } = useAppSelector((state) => state.products);

  useEffect(() => {
    dispatch(loadProducts());
  }, [dispatch]);

  if (status === 'loading') {
    return <p>Loading...</p>;
  }

  if (status === 'failed') {
    return <p>Error: {error}</p>;
  }

  return (
    <ul>
      {items.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </ul>
  );
}
