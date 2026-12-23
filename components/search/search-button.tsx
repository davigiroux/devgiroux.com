'use client';

import { Search } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useSearch } from './search-provider';

export function SearchButton() {
  const { openSearch } = useSearch();
  const t = useTranslations('search');

  return (
    <button
      type="button"
      onClick={openSearch}
      className="mb-8 sm:mb-12 flex min-h-12 items-center gap-2 rounded-full border-2 border-black px-5 font-semibold hover:bg-black hover:text-white"
    >
      <Search aria-hidden="true" className="size-4" strokeWidth={3} />
      {t('title')}
    </button>
  );
}
