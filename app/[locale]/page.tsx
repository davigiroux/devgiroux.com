import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import portrait from '@/public/images/davi-giroux.jpg';
import { Bio } from '@/components/home/bio';
import { WorkList } from '@/components/work-list';
import { getLatestPosts } from '@/lib/posts';
import { Locale } from '@/lib/i18n';
import { Link } from '@/lib/navigation';
import { repos } from '@/lib/projects';

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('home');
  const tNav = await getTranslations('nav');
  const posts = getLatestPosts(3, locale as Locale);

  const panel = 'gutter flex flex-col items-start gap-5 py-16 sm:py-20';
  const more = 'inline-flex min-h-11 items-center font-semibold underline hover:no-underline';

  return (
    <>
      <div className="split overflow-hidden">
        <h1
          className="display crossing pt-[2vw] pb-[2.5vw] text-center text-[15vw] whitespace-nowrap"
          style={{ letterSpacing: '-0.045em' }}
        >
          Davi Giroux
        </h1>
      </div>

      <div className="grid md:grid-cols-2">
        <div className="gutter flex flex-col items-start justify-between gap-10 py-10 md:pb-14">
          <Bio />
          <p className="max-w-[27em] text-muted">
            {t.rich('expression', { i: (chunks) => <i lang="pt-BR">{chunks}</i> })}
          </p>
        </div>
        <div className="relative aspect-square md:aspect-auto md:min-h-[46vw]">
          <Image
            src={portrait}
            alt="Davi Giroux"
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover object-top"
          />
        </div>
      </div>

      <WorkList />

      <div className="grid md:grid-cols-2">
        <section className={`${panel} bg-black text-white`}>
          <h2 className="display text-[40px]">{tNav('projects')}</h2>
          <div className="max-w-[24em] space-y-[0.8em] text-[26px] leading-[1.3] font-medium tracking-[-0.015em]">
            <p>{t('projects.safepool')}</p>
            <p>
              {t.rich('projects.safenudge', {
                a: (chunks) => (
                  <a href={repos.safenudge} className="underline hover:no-underline">
                    {chunks}
                  </a>
                ),
              })}
            </p>
          </div>
          <Link href="/projects" className={more}>
            {t('projects.all')}
          </Link>
        </section>
        <section className={panel}>
          <h2 className="display text-[40px]">{tNav('blog')}</h2>
          <ul className="max-w-[26em] space-y-4 text-[24px] leading-[1.25] font-semibold tracking-[-0.01em]">
            {posts.map(({ slug, frontmatter }) => (
              <li key={slug}>
                <Link href={`/blog/${slug}`} className="hover:underline">
                  {frontmatter.title}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/blog" className={more}>
            {t('allPosts')}
          </Link>
        </section>
      </div>
    </>
  );
}
