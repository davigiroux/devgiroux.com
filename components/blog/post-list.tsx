import { useLocale, useTranslations } from 'next-intl';
import { formatShortDate, Locale } from '@/lib/i18n';
import { Link } from '@/lib/navigation';
import type { PostMeta } from '@/lib/posts';

export function PostList({ posts }: { posts: PostMeta[] }) {
  const locale = useLocale() as Locale;
  const t = useTranslations('article');

  return (
    <ol className="border-b-2">
      {posts.map(({ slug, frontmatter, readingTime, isFallback }) => (
        <li
          key={slug}
          className="relative grid gap-x-10 gap-y-3 border-t-2 py-7 sm:py-10 md:grid-cols-[2fr_9fr]"
        >
          <p className="font-semibold">
            <time dateTime={frontmatter.date}>{formatShortDate(frontmatter.date, locale)}</time>
            <span className="block font-normal text-muted">
              {t('minRead', { minutes: parseInt(readingTime) })}
            </span>
          </p>
          <div className="max-w-[44em]">
            <h2 className="text-[clamp(24px,2.6vw,34px)] leading-[1.15] font-bold tracking-[-0.02em] text-balance">
              <Link
                href={`/blog/${slug}`}
                className="after:absolute after:inset-0 hover:underline"
              >
                {frontmatter.title}
              </Link>
              {isFallback && (
                <span className="text-base font-normal tracking-normal text-muted">
                  {' '}
                  ({t('englishTag')})
                </span>
              )}
            </h2>
            <p className="mt-3 text-muted">{frontmatter.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
