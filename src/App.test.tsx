import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';
import { makeStore } from './test/testUtils';

const mockProducts = [
  {
    id: 1,
    title: 'Test Backpack',
    price: 29.99,
    description: 'Great backpack',
    category: 'bags',
    image: 'https://example.com',
    rating: { rate: 4.5, count: 10 },
  },
];

function renderApp(initialRoute = '/') {
  const store = makeStore();
  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[initialRoute]}>
        <App />
      </MemoryRouter>
    </Provider>,
  );
}

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    delete document.documentElement.dataset.theme;

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockProducts),
      }),
    );
  });

  it('renders navigation and loads products on initial route', async () => {
    renderApp('/');

    expect(screen.getByRole('link', { name: /products/iu })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /cart/iu })).toBeInTheDocument();
    expect(await screen.findByText('Test Backpack')).toBeInTheDocument();
  });

  it('adds product to cart, persists to localStorage and updates quantity on /cart', async () => {
    const user = userEvent.setup();
    renderApp('/');

    await user.click(await screen.findByRole('button', { name: /add to cart/iu }));
    expect(localStorage.getItem('app-cart')).toBe(JSON.stringify([{ id: 1, quantity: 1 }]));
    expect(screen.getByLabelText(/cart summary/iu)).toHaveTextContent('1');

    await user.click(screen.getByRole('link', { name: /^cart$/iu }));
    expect(await screen.findByText('Test Backpack')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /increase quantity/iu }));
    expect(screen.getByLabelText(/cart summary/iu)).toHaveTextContent('2');

    await user.click(screen.getByRole('button', { name: /remove/iu }));
    expect(screen.getByText(/empty/iu)).toBeInTheDocument();
  });
});
