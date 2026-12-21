import { useEffect } from 'react';
import { useSearchParams } from 'react-router';

export function useCharacterSearchParams() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get('name') ?? '';
  const rawPage = Number(searchParams.get('page'));
  const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;

  useEffect(() => {
    if (searchParams.get('page') !== String(page)) {
      const next = new URLSearchParams(searchParams);
      next.set('page', String(page));
      setSearchParams(next, { replace: true });
    }
  }, [page, searchParams, setSearchParams]);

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
