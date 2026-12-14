import { useState } from 'react';

export function CrashTestButton() {
  const [shouldCrash, setShouldCrash] = useState(false);

  if (shouldCrash) {
    throw new Error('Test crash');
  }

  return (
    <button type="button" onClick={() => setShouldCrash(true)}>
      Test error boundary
    </button>
  );
}
