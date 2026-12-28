import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { cartListener } from '../store/cartListener';
import productsReducer from '../store/slices/productsSlice';
import cartReducer from '../store/slices/cartSlice';

const rootReducer = combineReducers({
  products: productsReducer,
  cart: cartReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

export function makeStore(preloadedState?: Partial<RootState>) {
  return configureStore({
    reducer: rootReducer,
    preloadedState,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().prepend(cartListener.middleware),
  });
}
