import { renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { SavedLocation } from '../types';
import { useRefetchLocations } from './useRefetchLocations';

const loadingLondon: SavedLocation = {
  id: '51.5,-0.12',
  name: 'London',
  latitude: 51.5,
  longitude: -0.12,
  units: 'metric',
  status: 'loading',
};

describe('useRefetchLocations', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('aborts in-flight refetch and does not dispatch after unmount', async () => {
    let capturedSignal: AbortSignal | undefined;
    let rejectFetch!: (reason?: unknown) => void;

    vi.stubGlobal(
      'fetch',
      vi.fn((_url: string, init?: RequestInit) => {
        capturedSignal = init?.signal ?? undefined;
        return new Promise((_resolve, reject) => {
          rejectFetch = reject;
        });
      }),
    );

    const dispatch = vi.fn();
    const { unmount } = renderHook(() => useRefetchLocations([loadingLondon], dispatch));

    expect(capturedSignal).toBeDefined();
    expect(capturedSignal?.aborted).toBe(false);

    unmount();

    expect(capturedSignal?.aborted).toBe(true);

    rejectFetch(new DOMException('Aborted', 'AbortError'));
    await Promise.resolve();

    expect(dispatch).not.toHaveBeenCalled();
  });
});
