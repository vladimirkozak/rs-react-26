import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { useLocalStorage } from './useLocalStorage';

const isNumber = (value: unknown): value is number => typeof value === 'number';

describe('useLocalStorage', () => {
  afterEach(() => {
    localStorage.clear();
  });

  it('uses the fallback when stored JSON is broken', () => {
    localStorage.setItem('count', '{broken');

    const { result } = renderHook(() => useLocalStorage('count', 0, isNumber));

    expect(result.current[0]).toBe(0);
  });

  it('reads a saved value', () => {
    localStorage.setItem('count', '5');

    const { result } = renderHook(() => useLocalStorage('count', 0, isNumber));

    expect(result.current[0]).toBe(5);
  });

  it('uses the fallback when stored value has a wrong type', () => {
    localStorage.setItem('count', JSON.stringify('not-a-number'));

    const { result } = renderHook(() => useLocalStorage('count', 0, isNumber));

    expect(result.current[0]).toBe(0);
  });

  it('writes serialized value to localStorage when setter is called', () => {
    const { result } = renderHook(() => useLocalStorage('count', 0, isNumber));

    act(() => {
      result.current[1](42);
    });

    expect(result.current[0]).toBe(42);
    expect(localStorage.getItem('count')).toBe('42');
  });
});
