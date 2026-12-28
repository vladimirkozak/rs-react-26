import { beforeEach, describe, expect, it } from 'vitest';
import { CART_STORAGE_KEY, loadCart, saveCart } from './cartStorage';

describe('cartStorage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('returns empty array when storage is empty', () => {
    expect(loadCart()).toEqual([]);
  });

  it('loads valid cart items from storage', () => {
    const valid = [{ id: 1, quantity: 2 }];
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(valid));

    expect(loadCart()).toEqual(valid);
  });

  it('returns empty array on malformed JSON', () => {
    localStorage.setItem(CART_STORAGE_KEY, '{broken-json');

    expect(loadCart()).toEqual([]);
  });

  it('returns empty array when stored value is not an array', () => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify({ id: 1, quantity: 2 }));

    expect(loadCart()).toEqual([]);
  });

  it('resets to empty array if any item is invalid', () => {
    const corrupted = [
      { id: 1, quantity: 2 },
      { id: -5, quantity: 1 },
    ];
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(corrupted));

    expect(loadCart()).toEqual([]);
  });

  it('saves cart items under CART_STORAGE_KEY', () => {
    const items = [{ id: 3, quantity: 4 }];
    saveCart(items);

    expect(localStorage.getItem(CART_STORAGE_KEY)).toBe(JSON.stringify(items));
  });
});
