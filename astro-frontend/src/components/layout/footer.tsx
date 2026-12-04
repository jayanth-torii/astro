import Link from 'next/link';
import { Facebook, Twitter, Instagram, Youtube, ArrowRight } from 'lucide-react';
import { SITE } from '@/lib/seo';

const columns = [
  {
    title: 'Explore',
    links: [
      { href: '/horoscope', label: 'Daily Horoscope' },
      { href: '/kundli-matching', label: 'Kundli Matching' },
      { href: '/astrologers', label: 'Talk to an Astrologer' },
      { href: '/live-sessions', label: 'Live Sessions' },
      { href: '/tools', label: 'Free Calculators' },
    ],
  },
  {
    title: 'Shop & Rewards',
    links: [
      { href: '/astro-shop', label: 'Astro Shop' },
      { href: '/astro-shop/purpose/money', label: 'Money Magnet' },
      { href: '/astro-shop/purpose/love', label: 'Love & Relationship' },
      { href: '/karma-points', label: 'Karma Points' },
      { href: '/referral', label: 'Refer & Earn' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '#', label: 'About Us' },
      { href: '#', label: 'Contact' },
      { href: '#', label: 'Privacy Policy' },
      { href: '#', label: 'Terms of Service' },
    ],
  },
];

const socials = [
  { href: '#', label: 'Facebook', icon: Facebook },
  { href: '#', label: 'Twitter', icon: Twitter },
  { href: '#', label: 'Instagram', icon: Instagram },
  { href: '#', label: 'YouTube', icon: Youtube },
];

export function Footer() {
  return (
    <footer className="night relative isolate overflow-hidden">
      <div className="aurora aurora-night" />
      <div className="stars" />
      <div className="container mx-auto px-4 pb-8 pt-12 md:px-6 md:pt-16">
        <div className="glass-night mb-10 flex flex-col items-start justify-between gap-4 rounded-3xl border p-6 md:flex-row md:items-center md:p-8">
          <div>
            <p className="eyebrow !text-primary">Your first consultation</p>
            <h2 className="mt-2 font-headline text-2xl font-extrabold md:text-3xl">
              Ask the stars <span className="text-gold">anything</span>
            </h2>
            <p className="mt-1 text-sm text-white/70">Talk to an expert Vedic astrologer, any time of the day.</p>
          </div>
          <Link
            href="/astrologers"
            className="press inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground"
          >
            Talk to Astrologer <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex min-h-11 items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-primary/30 to-primary/5 ring-1 ring-primary/40">
                <img src="/logo.svg" alt="" className="h-7 w-7 object-contain" />
              </span>
              <span className="font-headline text-xl font-extrabold">
                <span className="text-gold">Jyothishya</span> Loka
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/65">
              Your trusted guide to the cosmos: honest Vedic readings, free Kundli tools and expert astrologers.
            </p>
            <div className="mt-4 flex gap-1">
              {socials.map(({ href, label, icon: Icon }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="state-layer grid h-11 w-11 place-items-center rounded-full text-white/70 hover:text-primary"
                >
                  <Icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">{col.title}</h3>
              <ul>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="flex min-h-11 items-center text-sm text-white/70 transition-colors hover:text-white md:min-h-9"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-center text-xs text-white/50 md:flex-row md:text-left">
          <p>&copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>Readings are guidance, not a substitute for professional advice.</p>
        </div>
      </div>
    </footer>
  );
}
