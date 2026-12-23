import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import portrait from '@/public/images/davi-giroux.jpg';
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
      <div className="gutter grid items-start gap-x-20 gap-y-14 pt-12 sm:pt-20 md:grid-cols-[7fr_5fr]">
        <div className="max-w-[34em] space-y-[1.3em] text-[21px] leading-[1.65]">
          {t.rich('body', {
            p: (chunks) => <p>{chunks}</p>,
            projects: (chunks) => (
              <Link href="/projects" className="underline decoration-2 hover:no-underline">
                {chunks}
              </Link>
            ),
          })}
        </div>
        <Image
          src={portrait}
          alt="Davi Giroux"
          sizes="(min-width: 768px) 40vw, 100vw"
          className="w-full"
        />
      </div>
      <WorkList />
    </>
  );
}
