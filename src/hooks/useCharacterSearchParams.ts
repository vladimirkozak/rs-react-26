import { useEffect } from 'react';
import { useSearchParams } from 'react-router';

export function useCharacterSearchParams() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('name') ?? '';
  const page = Math.max(1, Number(searchParams.get('page')) || 1);

  useEffect(() => {
    if (!searchParams.has('page')) {
      const next = new URLSearchParams(searchParams);
      next.set('page', '1');
      setSearchParams(next, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const setSearch = (value: string) => {
    const next = new URLSearchParams({ page: '1' });

    if (value) {
      next.set('name', value);
    }

    setSearchParams(next);
  };

  const setPage = (p: number) => {
    const next = new URLSearchParams(searchParams);
    next.set('page', String(p));
    setSearchParams(next);
  };

  return {
    search,
    page,
    setSearch,
    setPage,
    query: searchParams.toString(),
  };
}
