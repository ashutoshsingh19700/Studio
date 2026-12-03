'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { bookHref, navLinks, site } from '@/lib/site';
import s from '@/components/lavender.module.css';

export function SiteLogo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`${s.logo} ${light ? s.logoLight : ''}`} aria-label={`${site.name}, home`}>
      AMIT
      <span className={s.spark} aria-hidden="true">
        ✦
      </span>
      <small>PHOTOGRAPHY</small>
    </Link>
  );
}

const phoneDigits = site.phone.replace(/\s/g, '');

const isActive = (href: string, pathname: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className={s.announce}>
        <div className={s.wrap}>
          <span className={s.star}>✦</span>
          <span>Now booking weddings for 2027</span>
          <span className={s.sep}>|</span>
          <Link className={s.hideSm} href={bookHref}>
            Book a free consultation
          </Link>
          <span className={s.sep}>|</span>
          <a className={s.hideSm} href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
            WhatsApp {site.phone.replace('+91 ', '')}
          </a>
          <span className={s.star}>✦</span>
        </div>
      </div>

      <header className={s.header}>
        <div className={s.wrap}>
          <button
            type="button"
            className={s.burger}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
          <SiteLogo />
          <nav className={s.nav} aria-label="Main">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={isActive(l.href, pathname) ? s.active : undefined}
                aria-current={isActive(l.href, pathname) ? 'page' : undefined}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className={s.headIcons}>
            <a href={`tel:${phoneDigits}`} aria-label="Call us">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
              </svg>
            </a>
            <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
              </svg>
            </a>
            <Link href={bookHref} className={`${s.btn} ${s.headBook}`}>
              Book a Shoot
            </Link>
          </div>
        </div>
        <nav className={`${s.mobileMenu} ${open ? s.open : ''}`} aria-label="Mobile">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
        </nav>
      </header>
    </>
  );
}
