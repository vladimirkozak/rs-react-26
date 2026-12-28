import { beforeEach, describe, expect, it, vi } from 'vitest';
import { makeStore } from '../../test/testUtils';
import { loadProducts } from './productsSlice';

describe('productsSlice', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('transitions from pending to failed when fetch fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
      }),
    );

    const store = makeStore();
    const promise = store.dispatch(loadProducts());

    expect(store.getState().products.status).toBe('loading');

    await promise;

    expect(store.getState().products.status).toBe('failed');
    expect(store.getState().products.error).toBeTruthy();
  });
});
