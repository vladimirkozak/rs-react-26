import { describe, expect, it } from 'vitest';
import cartReducer, {
  addToCart,
  decrementQuantity,
  incrementQuantity,
  removeFromCart,
} from './cartSlice';
import type { RootState } from '../hooks';
import { selectCartProducts, selectTotalCount, selectTotalPrice } from '../selectors/cartSelectors';

describe('cartSlice reducers', () => {
  it('adds new product and increments quantity if already in cart', () => {
    let state = cartReducer(undefined, addToCart(1));
    expect(state.items).toEqual([{ id: 1, quantity: 1 }]);

    state = cartReducer(state, addToCart(1));
    expect(state.items).toEqual([{ id: 1, quantity: 2 }]);
  });

  it('increments, decrements and removes items', () => {
    let state = { items: [{ id: 1, quantity: 2 }] };

    state = cartReducer(state, incrementQuantity(1));
    expect(state.items[0].quantity).toBe(3);

    state = cartReducer(state, decrementQuantity(1));
    expect(state.items[0].quantity).toBe(2);

    state = cartReducer({ items: [{ id: 1, quantity: 1 }] }, decrementQuantity(1));
    expect(state.items).toEqual([]);

    state = cartReducer({ items: [{ id: 2, quantity: 5 }] }, removeFromCart(2));
    expect(state.items).toEqual([]);
  });
});

describe('cart selectors', () => {
  it('computes detailed items, total count and total price', () => {
    const mockState = {
      products: {
        items: [
          {
            id: 1,
            title: 'Shirt',
            price: 20,
            description: '',
            category: 'clothes',
            image: 'img.png',
          },
        ],
        status: 'succeeded',
        error: null,
      },
      cart: {
        items: [
          { id: 1, quantity: 3 },
          { id: 999, quantity: 1 },
        ],
      },
    } as RootState;

    expect(selectCartProducts(mockState)).toHaveLength(1);
    expect(selectTotalCount(mockState)).toBe(4);
    expect(selectTotalPrice(mockState)).toBe(60);
  });
});
