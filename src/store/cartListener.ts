import { createListenerMiddleware } from '@reduxjs/toolkit';
import { saveCart } from './cartStorage';
import type { AppDispatch, RootState } from './hooks';

export const cartListener = createListenerMiddleware();

const startCartListening = cartListener.startListening.withTypes<RootState, AppDispatch>();

startCartListening({
  predicate: (_action, currentState, previousState) => {
    return currentState.cart.items !== previousState.cart.items;
  },
  effect: (_action, listenerApi) => {
    saveCart(listenerApi.getState().cart.items);
  },
});
