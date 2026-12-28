import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './slices/productsSlice';
import cartReducer from './slices/cartSlice';
import { loadCart } from './cartStorage';
import { cartListener } from './cartListener';

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
  },
  preloadedState: {
    cart: {
      items: loadCart(),
    },
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().prepend(cartListener.middleware),
});
