'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';

interface Heading {
  id: string;
  text: string;
  level: number;
}

interface TableOfContentsProps {
  selector?: string;
}

export function TableOfContents({ selector = 'article' }: TableOfContentsProps) {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeId, setActiveId] = useState<string>('');
  const t = useTranslations('article');

  useEffect(() => {
    const container = document.querySelector(selector);
    if (!container) return;

    const elements = container.querySelectorAll('h2, h3, h4');
    const headingData: Heading[] = Array.from(elements).map((element) => ({
      id: element.id,
      text: element.textContent || '',
      level: Number(element.tagName.charAt(1)),
    }));

    setHeadings(headingData);
  }, [selector]);

  useEffect(() => {
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-80px 0px -80% 0px',
        threshold: 1,
      }
    );

    headings.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) {
    return null;
  }

  return (
    <nav aria-labelledby="on-this-page" className="sticky top-8 text-base">
      <p id="on-this-page" className="mb-2 font-bold">
        {t('onThisPage')}
      </p>

      <ul>
        {headings.map(({ id, text, level }) => (
          <li
            key={id}
            style={{ paddingLeft: `${(level - 2) * 0.75}rem` }}
          >
            <a
              href={`#${id}`}
              aria-current={activeId === id ? 'location' : undefined}
              className="block py-1 leading-snug text-muted hover:underline aria-[current=location]:font-semibold aria-[current=location]:text-foreground"
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
