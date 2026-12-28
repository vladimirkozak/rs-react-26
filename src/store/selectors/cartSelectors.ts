import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../hooks';

const selectCartItems = (state: RootState) => state.cart.items;
const selectProducts = (state: RootState) => state.products.items;

export const selectCartProducts = createSelector(
  [selectCartItems, selectProducts],
  (cartItems, products) =>
    cartItems
      .map((item) => {
        const product = products.find((p) => p.id === item.id);
        return product ? { ...product, quantity: item.quantity } : null;
      })
      .filter((item) => item !== null),
);

export const selectTotalCount = createSelector([selectCartItems], (items) =>
  items.reduce((sum, item) => sum + item.quantity, 0),
);

export const selectTotalPrice = createSelector([selectCartProducts], (items) =>
  items.reduce((sum, item) => sum + item.price * item.quantity, 0),
);
