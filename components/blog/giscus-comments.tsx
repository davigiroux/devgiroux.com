'use client';

import { useEffect, useRef } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { siteConfig } from '@/lib/config';

/** Both languages of a post share one discussion, keyed by its slug. */
export function GiscusComments({ slug }: { slug: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const locale = useLocale();
  const t = useTranslations('article');

  useEffect(() => {
    if (!ref.current || ref.current.hasChildNodes()) return;

    const script = document.createElement('script');
    script.src = 'https://giscus.app/client.js';
    script.setAttribute('data-repo', siteConfig.giscus.repo);
    script.setAttribute('data-repo-id', siteConfig.giscus.repoId);
    script.setAttribute('data-category', siteConfig.giscus.category);
    script.setAttribute('data-category-id', siteConfig.giscus.categoryId);
    script.setAttribute('data-mapping', 'specific');
    script.setAttribute('data-term', slug);
    script.setAttribute('data-strict', '0');
    script.setAttribute('data-reactions-enabled', '1');
    script.setAttribute('data-emit-metadata', '0');
    script.setAttribute('data-input-position', 'bottom');
    script.setAttribute('data-theme', 'light');
    script.setAttribute('data-lang', locale === 'pt-BR' ? 'pt' : 'en');
    script.setAttribute('data-loading', 'lazy');
    script.crossOrigin = 'anonymous';
    script.async = true;

    ref.current.appendChild(script);
  }, [slug, locale]);

  return (
    <section className="mt-16">
      <h2 className="display mb-6 text-[28px]">{t('comments')}</h2>
      <div ref={ref} className="giscus" />
    </section>
  );
}
