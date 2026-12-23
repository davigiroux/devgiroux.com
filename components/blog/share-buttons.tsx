'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

interface ShareButtonsProps {
  url: string;
  title: string;
}

export function ShareButtons({ url, title }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);
  const t = useTranslations('share');

  const links = [
    {
      label: 'LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    },
    {
      label: 'X',
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
    },
    {
      label: 'WhatsApp',
      href: `https://wa.me/?text=${encodeURIComponent(`${title} - ${url}`)}`,
    },
  ];

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const itemClass = 'inline-flex min-h-11 items-center underline hover:decoration-2';

  return (
    <div className="mt-14 flex flex-wrap items-center gap-x-6 border-t-2 pt-4">
      <span className="font-semibold">{t('label')}</span>
      {links.map(({ label, href }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={itemClass}>
          {label}
        </a>
      ))}
      <button type="button" onClick={handleCopyLink} className={itemClass}>
        <span aria-live="polite">{copied ? t('copied') : t('copyLink')}</span>
      </button>
    </div>
  );
}
