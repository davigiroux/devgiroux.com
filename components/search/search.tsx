'use client';

import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { SearchProvider } from './search-provider';
import type { SearchPost } from './search-dialog';

interface SearchProps {
  children?: React.ReactNode;
}

export function Search({ children }: SearchProps) {
  const locale = useLocale();
  const [posts, setPosts] = useState<SearchPost[]>([]);

  useEffect(() => {
    fetch(`/api/posts?locale=${locale}`)
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch(console.error);
  }, [locale]);

  return <SearchProvider posts={posts}>{children}</SearchProvider>;
}
