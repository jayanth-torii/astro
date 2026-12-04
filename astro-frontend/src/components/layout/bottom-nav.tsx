'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Sparkles, MessageCircle, Calculator, ShoppingBag } from 'lucide-react';

/**
 * Material 3 navigation bar, phones only (display is decided in globals.css MOBILE LAYER).
 * Anatomy: 80dp bar, 64x32dp indicator pill behind a 24dp icon, always-visible label.
 * Selection uses three cues, only one of them colour: pill + heavier stroke + bold label.
 */
const DESTINATIONS = [
  { href: '/', label: 'Home', icon: Home, match: (p: string) => p === '/' },
  { href: '/horoscope', label: 'Horoscope', icon: Sparkles, match: (p: string) => p.startsWith('/horoscope') },
  { href: '/astrologers', label: 'Astrologers', icon: MessageCircle, match: (p: string) => p.startsWith('/astrologers') || p.startsWith('/live-sessions') },
  { href: '/tools', label: 'Tools', icon: Calculator, match: (p: string) => p.startsWith('/tools') || p.startsWith('/kundli-matching') },
  { href: '/astro-shop', label: 'Shop', icon: ShoppingBag, match: (p: string) => p.startsWith('/astro-shop') || p.startsWith('/cart') },
];

/** Focused flows where a bar would compete with the page's own primary action. */
const HIDDEN_PREFIXES = ['/chat', '/checkout', '/login', '/register', '/order-confirmation'];

export const shouldShowBottomNav = (pathname: string) => !HIDDEN_PREFIXES.some((p) => pathname.startsWith(p));

export function BottomNav() {
  const pathname = usePathname() || '/';
  if (!shouldShowBottomNav(pathname)) return null;

  return (
    <nav className="m-nav" aria-label="Primary">
      {DESTINATIONS.map(({ href, label, icon: Icon, match }) => {
        const active = match(pathname);
        return (
          <Link key={href} href={href} className="m-nav-item" aria-current={active ? 'page' : undefined}>
            <span className="m-nav-icon">
              <Icon aria-hidden="true" />
            </span>
            <span className="m-nav-label">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
