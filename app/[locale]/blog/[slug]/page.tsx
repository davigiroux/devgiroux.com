import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { getPostBySlug, getAllSlugs, type Post, type PostFrontmatter } from '@/lib/posts';
import { compileMDXContent } from '@/lib/mdx';
import { ArticleHeader } from '@/components/blog/article-header';
import { TableOfContents } from '@/components/blog/table-of-contents';
import { ShareButtons } from '@/components/blog/share-buttons';
import { GiscusComments } from '@/components/blog/giscus-comments';
import { siteConfig } from '@/lib/config';
import { locales, Locale, getLocalizedPath } from '@/lib/i18n';

interface BlogPostPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  const params: { locale: string; slug: string }[] = [];

  for (const slug of slugs) {
    for (const locale of locales) {
      params.push({ locale, slug });
    }
  }

  return params;
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPostBySlug(slug, locale as Locale);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  const { frontmatter } = post;
  const localizedPath = getLocalizedPath(`/blog/${slug}`, locale as Locale);
  const url = `${siteConfig.url}${localizedPath}`;
  const ogImage = frontmatter.coverImage || `${siteConfig.url}/og/${locale}/blog/${slug}`;

  return {
    title: frontmatter.title,
    description: frontmatter.description,
    authors: [{ name: siteConfig.author.name }],
    openGraph: {
      title: frontmatter.title,
      description: frontmatter.description,
      type: 'article',
      publishedTime: frontmatter.date,
      locale: locale === 'pt-BR' ? 'pt_BR' : 'en_US',
      url,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: frontmatter.title,
        },
      ],
      tags: frontmatter.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: frontmatter.title,
      description: frontmatter.description,
      images: [ogImage],
      creator: siteConfig.author.twitter,
    },
    alternates: {
      canonical: url,
      languages: {
        'en': `${siteConfig.url}/blog/${slug}`,
        'pt-BR': `${siteConfig.url}/pt-br/blog/${slug}`,
        'x-default': `${siteConfig.url}/blog/${slug}`,
      },
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const typedLocale = locale as Locale;
  const post = getPostBySlug(slug, typedLocale);

  if (!post) {
    notFound();
  }

  const { content } = await compileMDXContent({
    // Posts may repeat their title as a leading heading; the page header already shows it.
    source: post.content.replace(/^\s*# .*\n/, ''),
  });

  const localizedPath = getLocalizedPath(`/blog/${slug}`, typedLocale);
  const url = `${siteConfig.url}${localizedPath}`;
  const { title, faq } = post.frontmatter;

  return (
    <>
      <div className="gutter grid gap-x-[max(5vw,40px)] pt-12 pb-16 sm:pt-28 lg:grid-cols-[minmax(0,1fr)_240px]">
        <div className="min-w-0 max-w-3xl">
          <ArticleHeader post={post} />

          <article className="text-[18px] sm:text-[19px] leading-[1.65]">{content}</article>

          {faq && faq.length > 0 && (
            <section className="mt-14 border-t-2 pt-8 text-[19px] leading-[1.65]">
              <h2 className="display text-[32px]">FAQ</h2>
              {faq.map((item) => (
                <div key={item.question} className="mt-6">
                  <h3 className="leading-snug font-bold">{item.question}</h3>
                  <p className="mt-1">{item.answer}</p>
                </div>
              ))}
            </section>
          )}

          <ShareButtons url={url} title={title} />
          <GiscusComments slug={slug} />
        </div>

        <aside className="hidden lg:block">
          <TableOfContents selector="article" />
        </aside>
      </div>

      <JsonLd data={blogPostingSchema(post, url, locale)} />
      {faq && faq.length > 0 && <JsonLd data={faqPageSchema(faq)} />}
    </>
  );
}

function JsonLd({ data }: { data: unknown }) {
  // Escape '<' to prevent script-tag breakout if any author-controlled
  // string contained '</script>' (canonical Next.js JSON-LD pattern).
  const safe = JSON.stringify(data).replace(/</g, '\\u003c');
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: safe }}
    />
  );
}

function blogPostingSchema(post: Post, url: string, locale: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.frontmatter.title,
    description: post.frontmatter.description,
    image: post.frontmatter.coverImage || `${siteConfig.url}/og/${locale}/blog/${post.slug}`,
    datePublished: post.frontmatter.date,
    inLanguage: locale,
    author: { '@type': 'Person', name: siteConfig.author.name },
    publisher: { '@type': 'Person', name: siteConfig.author.name, url: siteConfig.url },
    keywords: post.frontmatter.tags.join(', '),
    url,
  };
}

function faqPageSchema(faq: NonNullable<PostFrontmatter['faq']>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}
