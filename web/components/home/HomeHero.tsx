'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import HomeImg from './HomeImg';
import s from '@/components/lavender.module.css';

export type HeroSlide = {
  id: string;
  eyebrow: string;
  line1: string;
  line2: string;
  accent: string;
  src: string | null;
  alt: string;
  position: string;
  cta: string;
  href: string;
};

const AUTOPLAY_MS = 5500;

/** Fading hero slider: navy gradient, short copy on the left, photo masked in from the right. */
export default function HomeHero({ slides }: { slides: HeroSlide[] }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => setCurrent((i) => (i + 1) % slides.length), [slides.length]);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const t = setTimeout(next, AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [current, paused, next, slides.length]);

  return (
    <section className={s.hero} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className={s.slides}>
        {slides.map((slide, i) => {
          const active = i === current;
          const Title = i === 0 ? 'h1' : 'h2';
          return (
            <div key={slide.id} className={`${s.slide} ${active ? s.active : ''}`} aria-hidden={!active}>
              <div className={s.photo}>
                <HomeImg
                  src={slide.src}
                  alt={slide.alt}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  position={slide.position}
                  eager={i === 0}
                />
              </div>
              <div className={s.copy}>
                <p className={s.eyebrow}>{slide.eyebrow}</p>
                <Title className={s.heroTitle}>
                  {slide.line1}
                  <br />
                  {slide.line2} <em>{slide.accent}</em>
                </Title>
                <div className={s.ctas}>
                  <Link href={slide.href} tabIndex={active ? 0 : -1} className={`${s.btn} ${s.btnLav}`}>
                    {slide.cta} →
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className={s.dots}>
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            aria-label={`Show slide ${i + 1}`}
            className={i === current ? s.on : undefined}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>
    </section>
  );
}
