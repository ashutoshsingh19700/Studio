import Link from 'next/link';
import { site } from '@/lib/site';
import { SiteLogo } from './Header';
import s from '@/components/lavender.module.css';

const COLUMNS = [
  {
    title: 'Services',
    links: [
      { href: '/services', label: 'Wedding' },
      { href: '/services', label: 'Pre-Wedding' },
      { href: '/services', label: 'Portraits' },
      { href: '/services', label: 'Events' },
      { href: '/services', label: 'Cinematic Films' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { href: '/about', label: 'About' },
      { href: '/portfolio', label: 'Portfolio' },
      { href: '/studio', label: 'Studio' },
      { href: '/testimonials', label: 'Testimonials' },
      { href: '/blog', label: 'Blog' },
    ],
  },
];

export default function Footer() {
  const phoneDigits = site.phone.replace(/\s/g, '');
  return (
    <footer className={s.footer}>
      <div className={`${s.wrap} ${s.cols}`}>
        <div className={s.brand}>
          <SiteLogo light />
          <p>Wedding, pre-wedding, portrait and event photography &amp; films. {site.addressLines.slice(1).join(', ')}.</p>
          <div className={s.socials}>
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z" />
              </svg>
            </a>
            <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
              </svg>
            </a>
            <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 8.2a3 3 0 0 0-2-2C18 5.7 12 5.7 12 5.7s-6 0-8 .5a3 3 0 0 0-2 2C1.7 10 1.7 12 1.7 12s0 2 .3 3.8a3 3 0 0 0 2 2c2 .5 8 .5 8 .5s6 0 8-.5a3 3 0 0 0 2-2c.3-1.8.3-3.8.3-3.8s0-2-.3-3.8zM10 15V9l5.2 3z" />
              </svg>
            </a>
          </div>
        </div>
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h5>{col.title}</h5>
            <ul>
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h5>Contact</h5>
          <ul>
            <li>
              <a href={`tel:${phoneDigits}`}>{site.phone}</a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>Email us</a>
            </li>
            <li>
              <Link href="/contact">Contact page</Link>
            </li>
            <li>{site.phoneHours}</li>
          </ul>
        </div>
      </div>
      <div className={`${s.wrap} ${s.bottom}`}>
        <span>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </span>
        <span>
          WhatsApp <a href={`https://wa.me/${site.whatsapp}`}>{site.phone.replace('+91 ', '')}</a> · {site.city}
        </span>
      </div>
    </footer>
  );
}
