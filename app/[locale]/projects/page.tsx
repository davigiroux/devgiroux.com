import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PageTitle } from '@/components/layout/page-title';
import { ProjectRow } from '@/components/projects/project-row';
import { Link } from '@/lib/navigation';
import { repos } from '@/lib/projects';

interface ProjectsPageProps {
  params: Promise<{ locale: string }>;
}

const otherProjects = [
  { key: 'basevault', name: 'BaseVault' },
  { key: 'flagkit', name: 'FlagKit' },
  { key: 'solescrow', name: 'SolEscrow' },
] as const;

export async function generateMetadata({ params }: ProjectsPageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'projects' });

  return {
    title: t('title'),
    description: t('description'),
  };
}

export default async function ProjectsPage({ params }: ProjectsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('projects');

  const panel = 'flex flex-col items-start gap-4 sm:gap-6';
  const text = 'max-w-[27em] text-[18px] leading-[1.6] sm:text-[22px] sm:leading-[1.55]';
  const name = 'display text-[clamp(36px,4.6vw,64px)]';
  const link = 'inline-flex min-h-11 items-center font-semibold underline hover:no-underline';

  return (
    <>
      <PageTitle>{t('title')}</PageTitle>

      <div className="gutter grid gap-x-20 gap-y-14 pt-10 sm:pt-20 md:grid-cols-2">
        <section className={panel}>
          <p className="font-semibold">{t('safepool.kind')}</p>
          <h2 className={name}>SafePool</h2>
          <p className={text}>{t('safepool.description')}</p>
          <p className={text}>
            <mark className="marker">{t('safepool.status')}</mark>
          </p>
        </section>
        <section className={panel}>
          <p className="font-semibold">{t('safenudge.kind')}</p>
          <h2 className={name}>SafeNudge</h2>
          <p className={text}>{t('safenudge.description')}</p>
          <p className={text}>
            <mark className="marker">{t('safenudge.status')}</mark>
          </p>
          <div className="flex flex-wrap gap-x-8">
            <a href={repos.safenudge} className={link}>
              {t('code')}
            </a>
            <Link href="/blog/building-safenudge-my-first-onchain-app" className={link}>
              {t('readPost')}
            </Link>
          </div>
        </section>
      </div>

      <section className="gutter py-18 sm:py-32">
        <h2 className="display mb-8 sm:mb-12 text-[40px]">{t('others')}</h2>
        <ul className="border-b-2">
          {otherProjects.map(({ key, name }) => (
            <ProjectRow
              key={key}
              name={name}
              status={t(`items.${key}.status`)}
              description={t(`items.${key}.description`)}
              href={repos[key]}
            />
          ))}
        </ul>
      </section>
    </>
  );
}
