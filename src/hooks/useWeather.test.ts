import { renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useWeather } from './useWeather';

function stubHangingFetch() {
  const signals: AbortSignal[] = [];

  vi.stubGlobal(
    'fetch',
    vi.fn((_url: string, init?: RequestInit) => {
      if (init?.signal) {
        signals.push(init.signal);
      }
      return new Promise(() => {});
    }),
  );

  return signals;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('useWeather', () => {
  it('aborts in-flight request on unmount', () => {
    const signals = stubHangingFetch();
    const { unmount } = renderHook(() => useWeather('London', 'metric'));

    expect(signals).toHaveLength(1);
    expect(signals[0].aborted).toBe(false);

    unmount();

    expect(signals[0].aborted).toBe(true);
  });

  it('aborts previous request when city changes', () => {
    const signals = stubHangingFetch();
    const { rerender } = renderHook(({ city }) => useWeather(city, 'metric'), {
      initialProps: { city: 'London' },
    });

    expect(signals).toHaveLength(1);
    expect(signals[0].aborted).toBe(false);

    rerender({ city: 'Paris' });

    expect(signals[0].aborted).toBe(true);
    expect(signals).toHaveLength(2);
    expect(signals[1].aborted).toBe(false);
  });
});
