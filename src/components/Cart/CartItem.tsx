import type { CartItem as CartItemType } from '../../types/cart';

export function CartItem({ product }: { product: CartItemType }) {
  return (
    <div>
      <span>{product.title}</span> - <span>{product.quantity}</span>
    </div>
  );
}
