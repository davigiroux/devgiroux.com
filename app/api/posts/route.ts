import { NextResponse } from 'next/server';
import { defaultLocale, isValidLocale } from '@/lib/i18n';
import { getAllPosts } from '@/lib/posts';

export async function GET(request: Request) {
  const locale = new URL(request.url).searchParams.get('locale') ?? '';
  const posts = getAllPosts(isValidLocale(locale) ? locale : defaultLocale);
  const searchPosts = posts.map((post) => ({
    slug: post.slug,
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    date: post.frontmatter.date,
    tags: post.frontmatter.tags,
  }));
  return NextResponse.json(searchPosts);
}
