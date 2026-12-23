import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { formatDate, Locale } from '@/lib/i18n';
import { Link } from '@/lib/navigation';
import type { Post } from '@/lib/posts';

export function ArticleHeader({ post }: { post: Post }) {
  const locale = useLocale() as Locale;
  const t = useTranslations('article');
  const { title, date, tags, coverImage } = post.frontmatter;

  return (
    <header className="mb-12">
      <h1 className="display mb-6 text-[clamp(36px,5.4vw,72px)] text-balance">{title}</h1>

      <p className="text-muted">
        <time dateTime={date}>{formatDate(date, locale)}</time>
        {', '}
        {t('minRead', { minutes: parseInt(post.readingTime) })}
      </p>

      {tags.length > 0 && (
        <ul className="mt-1 flex flex-wrap gap-x-4 text-muted">
          {tags.map((tag) => (
            <li key={tag}>
              <Link
                href={`/tag/${encodeURIComponent(tag)}`}
                className="inline-flex min-h-8 items-center underline hover:text-foreground"
              >
                {tag}
              </Link>
            </li>
          ))}
        </ul>
      )}

      {post.isFallback && <p className="mt-6 font-semibold">{t('onlyEnglish')}</p>}

      {coverImage && (
        <div className="relative mt-10 aspect-video w-full">
          <Image
            src={coverImage}
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 768px, 100vw"
            className="object-cover"
          />
        </div>
      )}
    </header>
  );
}
