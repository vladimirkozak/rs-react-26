import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CrashTestButton } from './CrashTestButton';
import { ErrorBoundary } from './ErrorBoundary';

describe('ErrorBoundary', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('shows the fallback when a child crashes', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const user = userEvent.setup();
    render(
      <ErrorBoundary>
        <CrashTestButton />
      </ErrorBoundary>,
    );

    await user.click(screen.getByRole('button', { name: /test error boundary/iu }));

    expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong');
  });

  it('restores children after Try again', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const user = userEvent.setup();
    render(
      <ErrorBoundary>
        <CrashTestButton />
      </ErrorBoundary>,
    );

    await user.click(screen.getByRole('button', { name: /test error boundary/iu }));
    await user.click(screen.getByRole('button', { name: /try again/iu }));

    expect(screen.getByRole('button', { name: /test error boundary/iu })).toBeInTheDocument();
  });
});
