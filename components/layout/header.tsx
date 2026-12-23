'use client';

import { useLocale, useTranslations } from 'next-intl';
import { getAlternateLocale, Locale } from '@/lib/i18n';
import { Link, usePathname } from '@/lib/navigation';

const navItems = [
  { href: '/about', key: 'about' },
  { href: '/projects', key: 'projects' },
  { href: '/blog', key: 'blog' },
] as const;

export function Header() {
  const pathname = usePathname();
  const t = useTranslations('nav');
  const otherLocale = getAlternateLocale(useLocale() as Locale);
  const isHome = pathname === '/';

  return (
    <header className="split">
      <nav
        aria-label={t('label')}
        className="crossing gutter flex items-center gap-x-4 py-3 text-base font-semibold sm:gap-x-8 sm:py-6 sm:text-[17px]"
      >
        {!isHome && (
          <Link
            href="/"
            aria-label={`Davi Giroux, ${t('home')}`}
            className="flex min-h-11 items-center font-extrabold hover:underline"
          >
            <span className="sm:hidden">DG</span>
            <span className="hidden sm:inline">Davi Giroux</span>
          </Link>
        )}
        {navItems.map(({ href, key }) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname === href ? 'page' : undefined}
            className="flex min-h-11 items-center hover:underline aria-[current=page]:underline aria-[current=page]:decoration-2"
          >
            {t(key)}
          </Link>
        ))}
        <Link
          href={pathname}
          locale={otherLocale}
          lang={otherLocale}
          className="ml-auto flex min-h-11 items-center hover:underline"
        >
          <span aria-hidden="true" className="sm:hidden">
            {otherLocale === 'en' ? 'EN' : 'PT'}
          </span>
          <span className="sr-only sm:not-sr-only">{t('otherLanguage')}</span>
        </Link>
      </nav>
    </header>
  );
}
