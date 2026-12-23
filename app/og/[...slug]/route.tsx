import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { getTranslations } from 'next-intl/server';
import { siteConfig } from '@/lib/config';
import { defaultLocale, isValidLocale } from '@/lib/i18n';
import { getPostBySlug } from '@/lib/posts';

// Use Node.js runtime since we need fs access for posts, the font and the photo
export const runtime = 'nodejs';

const width = 1200;
const height = 630;

/** Marker-pen text. Each word carries its own black, so lines can wrap and still join up. */
function Marked({ text }: { text: string }) {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        fontSize: text.length > 60 ? 78 : 92,
        lineHeight: 1.16,
        letterSpacing: -2.5,
        color: '#fff',
      }}
    >
      {text.split(/\s+/).map((word, i) => (
        <div
          key={i}
          style={{
            display: 'flex',
            marginBottom: 6,
            padding: '0 0.13em 0.08em',
            backgroundColor: '#000',
          }}
        >
          {word}
        </div>
      ))}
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
  const t = await getTranslations({ locale, namespace: 'home' });
  const text = post
    ? post.frontmatter.title
    : t.markup('bio.short', { p: (chunks) => chunks });

  const [font, face] = await Promise.all([
    readFile(join(process.cwd(), 'assets/fonts/SchibstedGrotesk-SemiBold.ttf')),
    readFile(join(process.cwd(), 'public/images/davi-giroux-face.jpg'), 'base64'),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width,
          height,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '56px 64px 52px',
          backgroundColor: '#fff',
          color: '#000',
          fontFamily: 'Schibsted Grotesk',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 24, fontSize: 36 }}>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img
            src={`data:image/jpeg;base64,${face}`}
            width={104}
            height={104}
            style={{ borderRadius: 52 }}
          />
          {siteConfig.name}
        </div>
        <Marked text={text} />
      </div>
    ),
    { width, height, fonts: [{ name: 'Schibsted Grotesk', data: font }] }
  );
}
