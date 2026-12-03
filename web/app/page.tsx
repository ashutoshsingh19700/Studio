import Link from 'next/link';
import HomeHero, { type HeroSlide } from '@/components/home/HomeHero';
import WorkRail, { type WorkItem } from '@/components/home/WorkRail';
import HomeImg from '@/components/home/HomeImg';
import s from '@/components/lavender.module.css';
import { findImage } from '@/lib/images';
import { bookHref, site } from '@/lib/site';
import { testimonials } from '@/lib/content/testimonials';
import type { SlotId } from '@/lib/slots';

const HERO: (Omit<HeroSlide, 'src'> & { slot: SlotId })[] = [
  {
    id: 'wedding',
    slot: 'home-hero',
    eyebrow: 'Wedding photography · Lucknow',
    line1: 'Your Wedding,',
    line2: 'Told As',
    accent: 'A Story',
    alt: 'Bride and groom portrait',
    position: 'center 18%',
    cta: 'Book Your Date',
    href: bookHref,
  },
  {
    id: 'pre-wedding',
    slot: 'portfolio-10',
    eyebrow: 'Pre-wedding',
    line1: 'Two Hearts,',
    line2: 'One',
    accent: 'Golden Hour',
    alt: 'Groom portrait',
    position: 'center 8%',
    cta: 'Plan Your Shoot',
    href: bookHref,
  },
  {
    id: 'portraits',
    slot: 'about-hero',
    eyebrow: 'Portraits & events',
    line1: 'Every Moment,',
    line2: 'Beautifully',
    accent: 'Framed',
    alt: 'Bridal portrait',
    position: 'center 22%',
    cta: 'Book a Session',
    href: bookHref,
  },
];

const CATEGORIES: { label: string; slot: SlotId; position: string }[] = [
  { label: 'Weddings', slot: 'cat-weddings', position: 'center 60%' },
  { label: 'Pre-Wedding', slot: 'portfolio-04', position: 'center 25%' },
  { label: 'Portraits', slot: 'cat-portraits', position: 'center 25%' },
  { label: 'Events', slot: 'cat-events', position: 'center 35%' },
  { label: 'Family', slot: 'cat-family', position: 'center 35%' },
  { label: 'Fashion', slot: 'cat-fashion', position: 'center 22%' },
];

const PROMOS: {
  title: string;
  second: string;
  script: boolean;
  body: [string, string];
  cta: string;
  href: string;
  slot: SlotId;
  position: string;
  bg: string;
}[] = [
  {
    title: 'Wedding',
    second: 'Stories',
    script: false,
    body: ['Full-day coverage', 'photo + cinematic film'],
    cta: 'Enquire',
    href: '/contact?service=wedding',
    slot: 'portfolio-01',
    position: 'center 30%',
    bg: 'linear-gradient(90deg,#dfe6f3 40%,#c9d6ec)',
  },
  {
    title: 'Bridal',
    second: 'Portraits',
    script: true,
    body: ['Mehndi, haldi', '& getting-ready'],
    cta: 'See Work',
    href: '/portfolio',
    slot: 'portfolio-12',
    position: 'center 20%',
    bg: 'linear-gradient(90deg,#eceef3 45%,#d9dce6)',
  },
  {
    title: 'Studio',
    second: 'Sessions',
    script: false,
    body: ['Portraits, products', '& family shoots'],
    cta: 'Book Studio',
    href: '/contact?service=portrait',
    slot: 'studio-1',
    position: 'center 30%',
    bg: 'linear-gradient(90deg,#ecebee 45%,#dcdbe1)',
  },
];

const WORK: (Omit<WorkItem, 'src'> & { slot: SlotId })[] = [
  { slot: 'portfolio-02', tag: 'Wedding', title: 'Ananya & Karan', sub: 'Lucknow · Wedding day' },
  { slot: 'portfolio-03', tag: 'Bridal', title: 'The Red Lehenga', sub: 'Bridal portraits' },
  { slot: 'portfolio-05', tag: 'Mehndi', title: 'Colours of Mehndi', sub: 'Pre-wedding rituals' },
  { slot: 'portfolio-06', tag: 'Events', title: 'Sangeet Night', sub: 'Event coverage' },
  { slot: 'portfolio-08', tag: 'Couple', title: 'Golden Hour', sub: 'Pre-wedding shoot' },
  { slot: 'portfolio-14', tag: 'Groom', title: "The Groom's Day", sub: 'Wedding portraits' },
  { slot: 'portfolio-16', tag: 'Lucknow', title: 'City of Nawabs', sub: 'Heritage locations' },
  { slot: 'portfolio-18', tag: 'Wedding', title: 'Vidaai', sub: 'Wedding day' },
];

const FEATURES = [
  {
    title: 'Candid & Cinematic',
    body: 'Photos and films together',
    icon: (
      <>
        <path d="M3 8h3l2-3h8l2 3h3v11H3z" />
        <circle cx="12" cy="13" r="4" />
      </>
    ),
  },
  {
    title: 'Quick Previews',
    body: 'Sneak peeks within a week',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
  },
  {
    title: 'Premium Albums',
    body: 'Handcrafted, made to last',
    icon: (
      <>
        <path d="M4 5h7v14H4zM13 5h7v14h-7z" />
        <path d="M11 5c.5 1 1.5 1 2 0" />
      </>
    ),
  },
  {
    title: 'Experienced Team',
    body: 'Years of weddings in Lucknow',
    icon: (
      <>
        <path d="M6 3h12l3 6-9 12L3 9z" />
        <path d="M3 9h18M9 3l3 18 3-18" />
      </>
    ),
  },
];

function initials(name: string) {
  return name
    .split(/\s|&/)
    .filter(Boolean)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export default function HomePage() {
  const slides: HeroSlide[] = HERO.map(({ slot, ...rest }) => ({ ...rest, src: findImage(slot) }));
  const work: WorkItem[] = WORK.map(({ slot, ...rest }) => ({ ...rest, src: findImage(slot) }));

  return (
    <div className={s.root}>
      <HomeHero slides={slides} />

      {/* Category circles */}
      <section className={s.cats}>
        <div className={`${s.wrap} ${s.noScrollbar}`}>
          {CATEGORIES.map((c) => (
            <Link key={c.label} className={s.cat} href="/portfolio">
              <div className={s.circle}>
                <HomeImg src={findImage(c.slot)} alt="" sizes="(min-width: 768px) 160px, 25vw" position={c.position} />
              </div>
              <span>{c.label}</span>
            </Link>
          ))}
          <Link className={s.cat} href={bookHref}>
            <div className={`${s.circle} ${s.circleScript}`}>Custom</div>
            <span>Shoot</span>
          </Link>
        </div>
      </section>

      {/* Promo cards */}
      <section className={s.promos}>
        <div className={s.wrap}>
          {PROMOS.map((p) => (
            <div key={p.title} className={s.promo} style={{ background: p.bg }}>
              <div className={s.pimg}>
                <HomeImg src={findImage(p.slot)} alt="" sizes="(min-width: 1024px) 20vw, 60vw" position={p.position} />
              </div>
              <div className={s.ptxt}>
                <h3>
                  {p.title}
                  {p.script ? (
                    <i>{p.second}</i>
                  ) : (
                    <>
                      <br />
                      {p.second}
                    </>
                  )}
                </h3>
                <p>
                  {p.body[0]}
                  <br />
                  {p.body[1]}
                </p>
                <Link href={p.href} className={`${s.btn} ${s.btnOutline}`}>
                  {p.cta} →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <WorkRail items={work} />

      {/* Features strip */}
      <section className={s.features}>
        <div className={s.wrap}>
          {FEATURES.map((f) => (
            <div key={f.title} className={s.feat}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
                {f.icon}
              </svg>
              <div>
                <b>{f.title}</b>
                <span>{f.body}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className={s.reviews}>
        <div className={s.wrap}>
          <div className={s.sectionHead}>
            <h2>Client Stories</h2>
            <div className={s.line} />
            <span className={s.sub}>Kind words from our couples</span>
          </div>
          <div className={s.reviewGrid}>
            {testimonials.slice(0, 3).map((t) => (
              <div key={t.name} className={s.review}>
                <div className={s.stars} aria-label={`${t.rating} out of 5 stars`}>
                  {'★'.repeat(t.rating)}
                </div>
                <blockquote>“{t.quote}”</blockquote>
                <div className={s.who}>
                  <div className={s.av}>{initials(t.name)}</div>
                  <div>
                    <b>{t.name}</b>
                    <span>{t.service}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom banner */}
      <section className={s.banner}>
        <div className={s.bimg}>
          <HomeImg src={findImage('home-cta')} alt="Couple at their wedding" sizes="(min-width: 768px) 62vw, 100vw" position="center 35%" />
        </div>
        <div className={s.btxt}>
          <p className={s.eyebrow}>Your day, your story</p>
          <h2>Let&apos;s Create Something Timeless</h2>
          <p className={s.lead}>Tell us your date — we&apos;ll plan the shoot, capture it, and deliver your memories.</p>
          <Link href={bookHref} className={`${s.btn} ${s.btnLav}`}>
            Book Your Date →
          </Link>
        </div>
      </section>

      {/* WhatsApp band */}
      <section className={s.waBand}>
        <div className={s.wrap}>
          <h3>Talk To {site.name}</h3>
          <p>Questions about packages, dates or albums? Chat with us on WhatsApp.</p>
          <a
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`${s.btn} ${s.btnLav}`}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.6 2.1 1.1 1 2.1 1.3 2.4 1.4.3.2.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.6-.1 1.1z" />
            </svg>
            Chat on WhatsApp
          </a>
        </div>
      </section>

    </div>
  );
}
