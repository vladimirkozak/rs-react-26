import type { Product } from './product';

export interface CartItem {
  id: number;
  quantity: number;
}

export type CartProduct = CartItem & Product;
