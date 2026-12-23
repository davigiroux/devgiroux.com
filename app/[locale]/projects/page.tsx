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

  const panel = 'gutter flex flex-col items-start gap-5 py-16 sm:py-20';
  const name = 'display text-[clamp(40px,5.4vw,80px)]';
  const link = 'inline-flex min-h-11 items-center font-semibold underline hover:no-underline';

  return (
    <>
      <PageTitle>{t('title')}</PageTitle>

      {/* The app on the white half, the program it runs on on the black half */}
      <div className="grid md:grid-cols-2">
        <section className={panel}>
          <p className="font-semibold">{t('safepool.kind')}</p>
          <h2 className={name}>SafePool</h2>
          <p className="max-w-[27em] text-[22px] leading-[1.4]">{t('safepool.description')}</p>
          <p className="max-w-[27em] text-[22px] leading-[1.4] font-bold">{t('safepool.status')}</p>
        </section>
        <section className={`${panel} bg-black text-white`}>
          <p className="font-semibold">{t('safenudge.kind')}</p>
          <h2 className={name}>SafeNudge</h2>
          <p className="max-w-[27em] text-[22px] leading-[1.4]">{t('safenudge.description')}</p>
          <p className="max-w-[27em] text-[22px] leading-[1.4] font-bold">
            {t('safenudge.status')}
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

      <section className="gutter py-20 sm:py-24">
        <h2 className="display mb-8 text-[40px]">{t('others')}</h2>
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
