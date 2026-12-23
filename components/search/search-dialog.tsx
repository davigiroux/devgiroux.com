'use client';

import { useMemo, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import Fuse from 'fuse.js';
import { X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { formatShortDate, Locale } from '@/lib/i18n';
import { useRouter } from '@/lib/navigation';

export interface SearchPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
}

interface SearchDialogProps {
  posts: SearchPost[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SearchDialog({ posts, open, onOpenChange }: SearchDialogProps) {
  const t = useTranslations('search');

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/70" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed top-[12vh] left-1/2 z-50 flex max-h-[76vh] w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 flex-col bg-white p-5 sm:p-7"
        >
          <Dialog.Title className="sr-only">{t('title')}</Dialog.Title>
          {/* Mounted with the dialog, so every opening starts from an empty search */}
          <SearchPanel posts={posts} onDone={() => onOpenChange(false)} />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function SearchPanel({ posts, onDone }: { posts: SearchPost[]; onDone: () => void }) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const router = useRouter();
  const locale = useLocale() as Locale;
  const t = useTranslations('search');

  const fuse = useMemo(
    () =>
      new Fuse(posts, {
        keys: [
          { name: 'title', weight: 2 },
          { name: 'description', weight: 1.5 },
          { name: 'tags', weight: 1.5 },
        ],
        threshold: 0.3,
        ignoreLocation: true,
        minMatchCharLength: 2,
      }),
    [posts]
  );
  const results = useMemo(
    () => (query.trim() ? fuse.search(query.trim()).map(({ item }) => item) : posts),
    [fuse, posts, query]
  );

  const openPost = (post: SearchPost) => {
    onDone();
    router.push(`/blog/${post.slug}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(0, Math.min(i + 1, results.length - 1)));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && results[selectedIndex]) {
      e.preventDefault();
      openPost(results[selectedIndex]);
    }
  };

  return (
    <>
      <div className="flex items-center gap-3 border-b-2 pb-3">
        <input
          type="text"
          autoFocus
          aria-label={t('title')}
          placeholder={t('placeholder')}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelectedIndex(0);
          }}
          onKeyDown={handleKeyDown}
          className="min-w-0 flex-1 text-[26px] font-bold tracking-[-0.02em] outline-none placeholder:text-[#767676]"
        />
        <Dialog.Close
          aria-label={t('close')}
          className="flex size-11 shrink-0 items-center justify-center"
        >
          <X aria-hidden="true" className="size-6" strokeWidth={2.5} />
        </Dialog.Close>
      </div>

      <div className="-mx-2 mt-3 overflow-y-auto">
        {results.length === 0 && query.trim() && (
          <p className="px-2 py-6">{t('noResults', { query: query.trim() })}</p>
        )}
        {results.map((post, index) => (
          <button
            key={post.slug}
            type="button"
            onClick={() => openPost(post)}
            onMouseEnter={() => setSelectedIndex(index)}
            className={`block w-full px-3 py-3 text-left ${
              index === selectedIndex ? 'bg-black text-white' : ''
            }`}
          >
            <span className="block leading-snug font-bold">{post.title}</span>
            <span className="block text-base">{formatShortDate(post.date, locale)}</span>
          </button>
        ))}
      </div>
    </>
  );
}
