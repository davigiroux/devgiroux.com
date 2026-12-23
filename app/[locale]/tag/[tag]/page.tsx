import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { getPostsByTag, getAllTags } from '@/lib/posts';
import { PostList } from '@/components/blog/post-list';
import { PageTitle } from '@/components/layout/page-title';
import { locales, Locale } from '@/lib/i18n';
import { Link } from '@/lib/navigation';

interface TagPageProps {
  params: Promise<{ locale: string; tag: string }>;
}

export async function generateStaticParams() {
  const tags = getAllTags();
  const params: { locale: string; tag: string }[] = [];

  for (const { tag } of tags) {
    for (const locale of locales) {
      params.push({ locale, tag: encodeURIComponent(tag) });
    }
  }

  return params;
}

export async function generateMetadata({ params }: TagPageProps): Promise<Metadata> {
  const { locale, tag } = await params;
  const decodedTag = decodeURIComponent(tag);
  const posts = getPostsByTag(decodedTag, locale as Locale);
  const t = await getTranslations({ locale, namespace: 'tag' });

  if (posts.length === 0) {
    return {
      title: 'Tag Not Found',
    };
  }

  return {
    title: t('title', { tag: decodedTag }),
    description: t('description', { tag: decodedTag }),
  };
}

export default async function TagPage({ params }: TagPageProps) {
  const { locale, tag } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('article');
  const decodedTag = decodeURIComponent(tag);
  const posts = getPostsByTag(decodedTag, locale as Locale);

  if (posts.length === 0) {
    notFound();
  }

  return (
    <>
      <PageTitle>{decodedTag}</PageTitle>
      <div className="gutter pt-10 pb-16 sm:pt-14">
        <PostList posts={posts} />
        <Link
          href="/blog"
          className="mt-8 inline-flex min-h-11 items-center font-semibold underline hover:no-underline"
        >
          {t('allPosts')}
        </Link>
      </div>
    </>
  );
}
