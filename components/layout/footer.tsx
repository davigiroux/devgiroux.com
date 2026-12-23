import { useLocale, useTranslations } from 'next-intl';
import { siteConfig } from '@/lib/config';
import { Locale } from '@/lib/i18n';

const socialLinks = [
  { href: siteConfig.links.github, label: 'GitHub' },
  { href: siteConfig.links.twitter, label: 'X' },
  { href: siteConfig.links.youtube, label: 'YouTube' },
  { href: siteConfig.links.instagram, label: 'Instagram' },
];

export function Footer() {
  const locale = useLocale() as Locale;
  const t = useTranslations('footer');
  const feedUrl = locale === 'pt-BR' ? '/pt-br/feed.xml' : '/feed.xml';

  return (
    <footer className="split-flipped gutter flex flex-col items-center gap-20 pt-24 pb-10 sm:gap-24 sm:pt-32">
      <a
        href={siteConfig.links.linkedin}
        className="display max-w-full rounded-full border-[3px] border-black bg-white px-[1.1em] pt-[0.55em] pb-[0.62em] text-center text-[clamp(22px,4.6vw,60px)] text-black outline-offset-4 hover:underline focus-visible:outline-[#767676]"
      >
        {t('contact')}
      </a>
      <div className="crossing flex w-full flex-wrap items-center justify-between gap-x-6 gap-y-1 text-base font-semibold sm:text-[17px]">
        {socialLinks.map(({ href, label }) => (
          <a key={label} href={href} className="flex min-h-11 items-center hover:underline">
            {label}
          </a>
        ))}
        {/* Plain anchor: the feed is a route handler, not a page */}
        <a href={feedUrl} className="flex min-h-11 items-center hover:underline">
          RSS
        </a>
      </div>
    </footer>
  );
}
