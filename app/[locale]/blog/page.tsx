import { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PostList } from '@/components/blog/post-list';
import { PageTitle } from '@/components/layout/page-title';
import { SearchButton } from '@/components/search/search-button';
import { getAllPosts } from '@/lib/posts';
import { Locale } from '@/lib/i18n';

interface BlogPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'blog' });

  return {
    title: t('title'),
    description: t('description'),
  };
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('blog');
  const posts = getAllPosts(locale as Locale);

  return (
    <>
      <PageTitle>{t('title')}</PageTitle>
      <div className="gutter pt-10 pb-16 sm:pt-14">
        <SearchButton />
        {posts.length > 0 ? <PostList posts={posts} /> : <p>{t('empty')}</p>}
      </div>
    </>
  );
}
