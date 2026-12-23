import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PageTitle } from '@/components/layout/page-title';
import { WorkList } from '@/components/work-list';
import { Link } from '@/lib/navigation';

interface AboutPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: AboutPageProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'about' });

  return {
    title: t('title'),
    description: t('description'),
  };
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('about');

  return (
    <>
      <PageTitle>{t('title')}</PageTitle>
      <div className="gutter gap-x-[max(5vw,40px)] pt-14 text-[21px] leading-[1.55] sm:pt-20 md:columns-2">
        {t.rich('body', {
          p: (chunks) => <p className="mb-[1.1em] break-inside-avoid">{chunks}</p>,
          projects: (chunks) => (
            <Link href="/projects" className="underline hover:no-underline">
              {chunks}
            </Link>
          ),
        })}
      </div>
      <WorkList />
    </>
  );
}
