'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import face from '@/public/images/davi-giroux-face.jpg';
import { MainNav } from '@/components/layout/main-nav';
import { Link, usePathname } from '@/lib/navigation';

export function Header() {
  const pathname = usePathname();
  const t = useTranslations('nav');

  // The home page opens with its own, larger introduction.
  if (pathname === '/') return null;

  return (
    <header className="gutter flex items-center justify-between gap-4 pt-6 sm:pt-12">
      <Link
        href="/"
        aria-label={`Davi Giroux, ${t('home')}`}
        className="flex shrink-0 items-center gap-3 text-[20px] font-bold hover:underline"
      >
        <Image src={face} alt="" priority sizes="56px" className="size-12 rounded-full sm:size-14" />
        <span className="hidden sm:inline">Davi Giroux</span>
      </Link>
      <MainNav />
    </header>
  );
}
