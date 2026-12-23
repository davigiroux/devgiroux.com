import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { siteConfig } from '@/lib/config';
import { defaultLocale, isValidLocale } from '@/lib/i18n';
import { getPostBySlug } from '@/lib/posts';

// Use Node.js runtime since we need fs access for posts and fonts
export const runtime = 'nodejs';

const width = 1200;
const height = 630;

/** One half of the card: a window onto the full-width layout, in that half's colours. */
function Half({ side, children }: { side: 'left' | 'right'; children: React.ReactNode }) {
  const isLeft = side === 'left';

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: isLeft ? 0 : width / 2,
        width: width / 2,
        height,
        display: 'flex',
        overflow: 'hidden',
        backgroundColor: isLeft ? '#fff' : '#000',
        color: isLeft ? '#000' : '#fff',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: isLeft ? 0 : -width / 2,
          width,
          height,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {children}
      </div>
    </div>
  );
}

function PostCard({ title }: { title: string }) {
  return (
    <div
      style={{
        width,
        height,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '56px 70px 44px',
      }}
    >
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          fontFamily: 'Archivo',
          fontSize: title.length > 60 ? 74 : 88,
          lineHeight: 1.06,
          letterSpacing: -2.5,
        }}
      >
        {title}
      </div>
      <div style={{ display: 'flex', fontSize: 30 }}>{siteConfig.name}</div>
    </div>
  );
}

function SiteCard() {
  return (
    <div style={{ display: 'flex', fontFamily: 'Archivo', fontSize: 188, letterSpacing: -8.5 }}>
      {siteConfig.name}
    </div>
  );
}

/**
 * /og/<locale>              the site's card
 * /og/<locale>/blog/<slug>  a post's card
 * /og/blog/<slug>           the same, for links shared before cards had a locale
 */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string[] }> }
) {
  const { slug } = await params;
  const locale = isValidLocale(slug[0]) ? slug[0] : defaultLocale;
  const [section, postSlug] = isValidLocale(slug[0]) ? slug.slice(1) : slug;

  const post = section === 'blog' && postSlug ? getPostBySlug(postSlug, locale) : null;
  const card = post ? <PostCard title={post.frontmatter.title} /> : <SiteCard />;

  const fonts = join(process.cwd(), 'assets/fonts');
  const [extraBold, medium] = await Promise.all([
    readFile(join(fonts, 'Archivo-ExtraBold.ttf')),
    readFile(join(fonts, 'Archivo-Medium.ttf')),
  ]);

  return new ImageResponse(
    (
      <div style={{ width, height, display: 'flex', fontFamily: 'Archivo Medium' }}>
        <Half side="left">{card}</Half>
        <Half side="right">{card}</Half>
      </div>
    ),
    {
      width,
      height,
      fonts: [
        { name: 'Archivo', data: extraBold },
        { name: 'Archivo Medium', data: medium },
      ],
    }
  );
}
