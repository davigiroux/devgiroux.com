'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import face from '@/public/images/davi-giroux-face.jpg';

const lengths = ['short', 'medium', 'long'] as const;
type Length = (typeof lengths)[number];

const textStyles: Record<Length, string> = {
  short:
    'max-w-[11em] text-[clamp(40px,7.6vw,128px)] leading-[1.06] font-semibold tracking-[-0.04em]',
  medium:
    'max-w-[22em] text-[clamp(25px,3.5vw,60px)] leading-[1.62] font-semibold tracking-[-0.025em]',
  long: 'gap-x-20 text-[20px] leading-[1.7] md:columns-2 [&>p]:mb-[1.3em] [&>p:first-child]:text-[30px] [&>p:first-child]:leading-[1.25] [&>p:first-child]:font-semibold [&>p:first-child]:tracking-[-0.02em]',
};

/** The bio is the page: the reader picks how much of it they have time for. */
export function Intro() {
  const t = useTranslations('home');
  const [length, setLength] = useState<Length>('medium');

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-10">
        <div className="flex items-center gap-4">
          <Image src={face} alt="" priority sizes="96px" className="size-24 rounded-full" />
          <h1 className="text-[22px] font-bold">Davi Giroux</h1>
        </div>
        <div
          role="group"
          aria-labelledby="how-long"
          className="flex flex-wrap items-center gap-x-1.5 gap-y-3 sm:gap-x-2"
        >
          <p id="how-long" className="w-full text-muted md:mr-2 md:w-auto">
            {t('howLong')}
          </p>
          {lengths.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={option === length}
              onClick={() => setLength(option)}
              className="min-h-12 rounded-full border-2 border-black px-2.5 text-[14px] font-semibold hover:underline aria-pressed:bg-black aria-pressed:text-white sm:px-5 sm:text-base"
            >
              {t(`lengths.${option}`)}
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite" className={textStyles[length]}>
        {/* The marker shows what this version adds to the shorter one */}
        {t.rich(`bio.${length}`, {
          p: (chunks) => <p>{chunks}</p>,
          n: (chunks) => <mark className="marker">{chunks}</mark>,
        })}
      </div>
    </>
  );
}
