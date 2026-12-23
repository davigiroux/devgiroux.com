'use client';

import { useLocale, useTranslations } from 'next-intl';
import { getAlternateLocale, Locale } from '@/lib/i18n';
import { Link, usePathname } from '@/lib/navigation';

const navItems = [
  { href: '/about', key: 'about' },
  { href: '/projects', key: 'projects' },
  { href: '/blog', key: 'blog' },
] as const;

/** Sits in the header, except on the home page, where it closes the page. */
export function MainNav() {
  const pathname = usePathname();
  const t = useTranslations('nav');
  const otherLocale = getAlternateLocale(useLocale() as Locale);
  const link = 'group flex min-h-11 items-center';
  const label =
    'px-[0.12em] pb-[0.06em] underline decoration-2 group-hover:bg-black group-hover:text-white group-hover:no-underline group-aria-[current=page]:bg-black group-aria-[current=page]:text-white group-aria-[current=page]:no-underline';

  return (
    <nav aria-label={t('label')} className="-mx-[0.12em] flex flex-wrap gap-x-3 text-base font-semibold md:gap-x-6 md:text-[18px]">
      {navItems.map(({ href, key }) => (
        <Link
          key={href}
          href={href}
          aria-current={pathname === href ? 'page' : undefined}
          className={link}
        >
          <span className={label}>{t(key)}</span>
        </Link>
      ))}
      <Link
        href={pathname}
        locale={otherLocale}
        lang={otherLocale}
        aria-label={t('otherLanguage')}
        className={link}
      >
        <span className={`${label} sm:hidden`}>{otherLocale === 'en' ? 'EN' : 'PT'}</span>
        <span className={`${label} hidden sm:inline`}>{t('otherLanguage')}</span>
      </Link>
    </nav>
  );
}
