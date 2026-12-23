import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import portrait from '@/public/images/davi-giroux.jpg';
import { companyTags } from '@/components/company-links';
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
      <div className="gutter grid items-start gap-x-20 gap-y-10 pt-8 sm:pt-20 md:grid-cols-[7fr_5fr]">
        <div className="max-w-[34em] space-y-[1.3em] text-[18px] leading-[1.6] sm:text-[21px] sm:leading-[1.65]">
          {t.rich('body', {
            ...companyTags,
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
          className="w-full max-md:order-first max-md:aspect-[5/4] max-md:object-cover max-md:object-top"
        />
      </div>
      <WorkList />
    </>
  );
}
