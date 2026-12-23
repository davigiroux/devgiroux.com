import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Intro } from '@/components/home/intro';
import { jobs } from '@/components/work-list';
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
  const tWork = await getTranslations('work');
  const posts = getLatestPosts(3, locale as Locale);

  const heading = 'mb-3 font-bold';
  const link = 'underline decoration-2 hover:no-underline';

  return (
    <div className="gutter flex flex-col gap-12 pt-8 pb-6 sm:gap-14 sm:pt-10">
      <Intro />

      <div className="grid gap-x-14 gap-y-10 border-t-2 pt-7 md:grid-cols-2 lg:grid-cols-3">
        <section>
          <h2 className={heading}>{tWork('title')}</h2>
          <ol className="space-y-2">
            {jobs.map((job) => (
              <li key={job} className="grid grid-cols-[6.4em_1fr] gap-3">
                <span>{tWork(`items.${job}.period`)}</span>
                <span className="font-semibold">{tWork(`items.${job}.name`)}</span>
              </li>
            ))}
          </ol>
        </section>
        <section>
          <h2 className={heading}>{tNav('projects')}</h2>
          <div className="space-y-3">
            <p>{t('projects.safepool')}</p>
            <p>
              {t.rich('projects.safenudge', {
                a: (chunks) => (
                  <a href={repos.safenudge} className={link}>
                    {chunks}
                  </a>
                ),
              })}
            </p>
          </div>
        </section>
        <section>
          <h2 className={heading}>{tNav('blog')}</h2>
          <ul className="space-y-3">
            {posts.map(({ slug, frontmatter }) => (
              <li key={slug}>
                <Link href={`/blog/${slug}`} className={link}>
                  {frontmatter.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
