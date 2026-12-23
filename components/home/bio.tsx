'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

const lengths = ['short', 'medium', 'long'] as const;
type Length = (typeof lengths)[number];

const textStyles: Record<Length, string> = {
  short:
    'text-[clamp(38px,5.4vw,92px)] leading-[1.04] font-bold tracking-[-0.035em] text-balance',
  medium: 'text-[clamp(22px,2.3vw,38px)] leading-[1.36] font-medium tracking-[-0.018em]',
  long: 'space-y-[1em] text-[clamp(17px,1.4vw,22px)] leading-[1.55]',
};

export function Bio() {
  const t = useTranslations('home');
  const [length, setLength] = useState<Length>('medium');
  const [showAdded, setShowAdded] = useState(false);

  const choose = (next: Length) => {
    if (next === length) return;
    // Only mark the new words when the reader asked for more, not for less.
    setShowAdded(lengths.indexOf(next) > lengths.indexOf(length));
    setLength(next);
  };

  return (
    <div className="flex flex-col items-start gap-8">
      <div role="group" aria-labelledby="how-long">
        <p id="how-long" className="mb-3 font-semibold">
          {t('howLong')}
        </p>
        <div className="flex flex-wrap gap-2">
          {lengths.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={option === length}
              onClick={() => choose(option)}
              className="min-h-12 rounded-full border-2 border-black px-3 text-[15px] font-semibold hover:underline aria-pressed:bg-black aria-pressed:text-white sm:px-5 sm:text-base"
            >
              {t(`lengths.${option}`)}
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite" className={textStyles[length]}>
        {t.rich(`bio.${length}`, {
          p: (chunks) => <p>{chunks}</p>,
          n: (chunks) => (showAdded ? <mark className="added">{chunks}</mark> : chunks),
        })}
      </div>
    </div>
  );
}
