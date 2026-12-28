import type { Product } from '../types/product';
import { ENDPOINTS } from './config';

export async function fetchProducts(): Promise<Product[]> {
  const res = await fetch(ENDPOINTS.products);

  if (!res.ok) {
    throw new Error(`Failed to fetch products: ${res.status}`);
  }

  return res.json();
}
