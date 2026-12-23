import { useTranslations } from 'next-intl';

export const jobs = ['now', 'slate', 'coinbase', 'xteam', 'pagbank'] as const;

export function WorkList() {
  const t = useTranslations('work');

  return (
    <section className="gutter py-18 sm:py-32">
      <h2 className="display mb-8 sm:mb-12 text-[40px]">{t('title')}</h2>
      <ol className="border-b-2">
        {jobs.map((job) => (
          <li key={job} className="grid gap-x-10 gap-y-2 border-t-2 py-6 sm:py-9 md:grid-cols-[2fr_4fr_5fr]">
            <p className="font-semibold">{t(`items.${job}.period`)}</p>
            <h3 className="text-[24px] sm:text-[28px] leading-[1.15] font-bold tracking-[-0.02em]">
              {t(`items.${job}.name`)}
            </h3>
            <p className="text-muted">{t(`items.${job}.description`)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
