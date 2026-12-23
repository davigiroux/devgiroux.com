import { useTranslations } from 'next-intl';
import { PageTitle } from '@/components/layout/page-title';
import { Link } from '@/lib/navigation';

export default function NotFound() {
  const t = useTranslations('errors');

  return (
    <>
      <PageTitle>404</PageTitle>
      <div className="gutter flex flex-col items-center gap-4 py-16 text-center sm:py-24">
        <p className="max-w-[20em] text-[26px] leading-[1.3] font-medium tracking-[-0.015em]">
          {t('notFound')}
        </p>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center font-semibold underline hover:no-underline"
        >
          {t('backHome')}
        </Link>
      </div>
    </>
  );
}
