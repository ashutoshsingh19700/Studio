'use client';

import { useRef } from 'react';
import Link from 'next/link';
import HomeImg from './HomeImg';
import s from '@/components/lavender.module.css';

export type WorkItem = { src: string | null; tag: string; title: string; sub: string; position?: string };

/** "Recent Work" heading row + horizontally snapping photo track with prev/next arrows. */
export default function WorkRail({ items }: { items: WorkItem[] }) {
  const track = useRef<HTMLDivElement>(null);

  function slide(dir: number) {
    const el = track.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    el.scrollBy({ left: dir * (first.offsetWidth + 22), behavior: 'smooth' });
  }

  return (
    <section className={s.railSec} id="work">
      <div className={s.wrap}>
        <div className={s.sectionHead}>
          <h2>Recent Work</h2>
          <div className={s.line} />
          <span className={s.sub}>Stories from our latest shoots</span>
          <div className={s.arrows}>
            <button type="button" aria-label="Previous" onClick={() => slide(-1)}>
              ‹
            </button>
            <button type="button" aria-label="Next" onClick={() => slide(1)}>
              ›
            </button>
          </div>
        </div>
        <div ref={track} className={`${s.rail} ${s.noScrollbar}`}>
          {items.map((w) => (
            <Link key={w.title} className={s.work} href="/portfolio">
              <div className={s.wimg}>
                <HomeImg
                  src={w.src}
                  alt={w.title}
                  sizes="(min-width: 1024px) 20vw, (min-width: 768px) 33vw, 50vw"
                  position={w.position}
                />
                <span className={s.tag}>{w.tag}</span>
              </div>
              <h4>{w.title}</h4>
              <small>{w.sub}</small>
            </Link>
          ))}
        </div>
        <div className={s.viewAll}>
          <Link href="/portfolio">View full portfolio →</Link>
        </div>
      </div>
    </section>
  );
}
