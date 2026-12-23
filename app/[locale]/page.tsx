import { getTranslations, setRequestLocale } from 'next-intl/server';
import { CompanyName } from '@/components/company-links';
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

  const section = 'grid gap-x-12 gap-y-5 max-sm:border-t-2 max-sm:pt-6 sm:gap-y-6 md:grid-cols-[3fr_9fr]';
  const heading = 'text-[20px] font-bold';
  const text = 'text-[18px] leading-[1.5] sm:text-[22px]';
  const link = 'underline decoration-2 hover:no-underline';

  return (
    <div className="gutter flex flex-col gap-14 pt-7 pb-6 sm:gap-28 sm:pt-16 sm:pb-24">
      <div className="flex flex-col gap-10 sm:gap-24">
        <Intro />
      </div>

      <section className={section}>
        <h2 className={heading}>{tWork('title')}</h2>
        <ol className={`${text} space-y-3 sm:space-y-4`}>
          {jobs.map((job) => (
            <li key={job} className="grid grid-cols-[1fr_auto] gap-x-6 sm:grid-cols-[2fr_1fr]">
              <span className="font-semibold">
                <CompanyName id={job}>{tWork(`items.${job}.name`)}</CompanyName>
              </span>
              <span className="text-muted max-sm:text-base max-sm:leading-[27px]">{tWork(`items.${job}.period`)}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className={section}>
        <h2 className={heading}>{tNav('projects')}</h2>
        <div className={`${text} max-w-[32em] space-y-5`}>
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

      <section className={section}>
        <h2 className={heading}>{tNav('blog')}</h2>
        <ul className={`${text} space-y-5`}>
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
  );
}
