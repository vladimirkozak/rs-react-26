import type { Product } from '../../types/product';

export function ProductCard({ product }: { product: Product }) {
  return <li>{product.title}</li>;
}
