'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { companyTags } from '@/components/company-links';
import { Ink } from '@/components/home/ink';
import face from '@/public/images/davi-giroux-face.jpg';

const lengths = ['short', 'medium', 'long'] as const;
type Length = (typeof lengths)[number];

const textStyles: Record<Length, string> = {
  short:
    'max-w-[11em] text-[clamp(46px,7.6vw,128px)] leading-[1.06] font-semibold tracking-[-0.04em]',
  medium:
    'max-w-[26em] min-[360px]:[&_mark]:whitespace-nowrap text-[27px] leading-[1.42] sm:text-[clamp(27px,2.6vw,52px)] sm:leading-[1.48] font-semibold tracking-[-0.025em]',
  long: 'gap-x-20 text-[18px] leading-[1.65] sm:text-[20px] sm:leading-[1.7] md:columns-2 [&>p]:mb-[1.3em] [&>p:first-child]:text-[26px] sm:[&>p:first-child]:text-[30px] [&>p:first-child]:leading-[1.25] [&>p:first-child]:font-semibold [&>p:first-child]:tracking-[-0.02em]',
};

/** The bio is the page: the reader picks how much of it they have time for. */
export function Intro() {
  const t = useTranslations('home');
  const [length, setLength] = useState<Length>('medium');

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-8 sm:gap-y-10">
        <div className="flex items-center gap-4">
          <Image src={face} alt="" priority sizes="96px" className="size-18 rounded-full sm:size-24" />
          <h1 className="text-[22px] font-bold">Davi Giroux</h1>
        </div>
        <div
          role="group"
          aria-labelledby="how-long"
          className="grid w-full grid-cols-3 items-center gap-x-2 gap-y-3 sm:flex sm:w-auto sm:flex-wrap"
        >
          <p id="how-long" className="col-span-3 text-muted sm:w-full md:mr-2 md:w-auto">
            {t('howLong')}
          </p>
          {lengths.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={option === length}
              onClick={() => setLength(option)}
              className="min-h-12 rounded-full border-2 border-black px-1 text-[clamp(13px,3.8vw,15px)] font-semibold hover:underline aria-pressed:bg-black aria-pressed:text-white sm:px-5 sm:text-base"
            >
              {t(`lengths.${option}`)}
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite">
        <div key={length} className={textStyles[length]}>
          <Ink>
            {t.rich(`bio.${length}`, {
              ...companyTags,
              p: (chunks) => <p>{chunks}</p>,
              k: (chunks) => <mark className="marker">{chunks}</mark>,
            })}
          </Ink>
        </div>
      </div>
    </>
  );
}
