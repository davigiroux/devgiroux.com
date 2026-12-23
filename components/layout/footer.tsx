'use client';

import { useLocale, useTranslations } from 'next-intl';
import { MainNav } from '@/components/layout/main-nav';
import { siteConfig } from '@/lib/config';
import { Locale } from '@/lib/i18n';
import { usePathname } from '@/lib/navigation';

const socialLinks = [
  { href: siteConfig.links.github, label: 'GitHub' },
  { href: siteConfig.links.twitter, label: 'X' },
  { href: siteConfig.links.youtube, label: 'YouTube' },
  { href: siteConfig.links.instagram, label: 'Instagram' },
];

export function Footer() {
  const isHome = usePathname() === '/';
  const locale = useLocale() as Locale;
  const t = useTranslations('footer');
  const feedUrl = locale === 'pt-BR' ? '/pt-br/feed.xml' : '/feed.xml';
  const social = 'flex min-h-11 items-center hover:underline';

  return (
    <footer className="gutter flex flex-wrap items-center justify-between gap-x-10 gap-y-4 pt-10 pb-10 sm:pt-16 sm:pb-14">
      {isHome && <MainNav />}
      <a
        href={siteConfig.links.linkedin}
        className="flex min-h-11 items-center font-semibold underline decoration-2 hover:no-underline"
      >
        {t('contact')}
      </a>
      <div className={`flex flex-wrap gap-x-5 text-base text-muted ${isHome ? 'w-full' : ''}`}>
        {socialLinks.map(({ href, label }) => (
          <a key={label} href={href} className={social}>
            {label}
          </a>
        ))}
        {/* Plain anchor: the feed is a route handler, not a page */}
        <a href={feedUrl} className={social}>
          RSS
        </a>
      </div>
    </footer>
  );
}
