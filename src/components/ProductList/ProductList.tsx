import { ProductCard } from '../ProductCard/ProductCard';
import { useAppSelector } from '../../store/hooks';

export function ProductList() {
  const { items, status, error } = useAppSelector((state) => state.products);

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
