import type { Metadata } from 'next';
import type * as React from 'react';
import { SITE } from '@/lib/seo';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

import { TrustedBySection } from '@/components/home/trusted-by-section';
import { ReviewsSection } from '@/components/home/reviews-section';
import {
  MessageCircle,
  HeartHandshake,
  Smile,
  Orbit,
  ArrowRight,
  Gem,
  Sparkles,
  Shield,
  Hand,
  Hourglass,
} from 'lucide-react';
import { getAstrologers } from '@/lib/queries';
import { AstrologerCard } from '@/components/astrologer-card';
import Image from 'next/image';
import { HeroCarousel } from '@/components/home/hero-carousel';
import { IntroVideo } from '@/components/home/intro-video';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  // openGraph replaces the parent's object as a whole, so repeat every field here.
  openGraph: {
    type: 'website',
    url: '/',
    siteName: SITE.name,
    locale: SITE.locale,
    title: `${SITE.name} | ${SITE.tagline}`,
    description: SITE.description,
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: `${SITE.name} logo` }],
  },
};

const topServices = [
  {
    title: 'Live Astrology Reading',
    description:
      'Connect with expert astrologers for one-on-one consultations and get immediate answers.',
    link: '/astrologers',
    icon: MessageCircle,
  },
  {
    title: 'Past Life Analysis',
    description: 'Uncover the story of your past life and its lessons.',
    link: '/tools/past-life-analysis',
    icon: Hourglass,
    status: 'live',
  },
  {
    title: 'Kundli Matching',
    description:
      'Check marriage compatibility with our detailed Vedic Kundli Milan tool.',
    link: '/tools/kundli-matching',
    icon: HeartHandshake,
  },
  {
    title: 'AI Palm Reading',
    description:
      'Uncover the secrets of your destiny hidden in your palm lines with our AI scanner.',
    link: '/tools/palm-reading',
    icon: Hand,
  },
  {
    title: 'AI Face Reading',
    description:
      'Discover your personality traits from a photo. Quick, fun, and surprisingly accurate.',
    link: '/tools/face-reading',
    icon: Smile,
  },
  {
    title: 'Detailed Birth Chart',
    description:
      'Generate your free Kundli to understand the planetary positions at the time of your birth.',
    link: '/tools/kundli',
    icon: Orbit,
  },
];

const homeCategories = [
  { name: 'Bracelets', icon: Gem, href: '/astro-shop/category/bracelets' },
  { name: 'Rudraksha', icon: Sparkles, href: '/astro-shop/category/rudraksha' },
  { name: 'Yantras', icon: Shield, href: '/astro-shop/category/yantras' },
  { name: 'Gemstones', icon: Gem, href: '/astro-shop/category/gemstones' },
];

const zodiac = [
  { slug: 'aries', name: 'Aries', symbol: '♈' },
  { slug: 'taurus', name: 'Taurus', symbol: '♉' },
  { slug: 'gemini', name: 'Gemini', symbol: '♊' },
  { slug: 'cancer', name: 'Cancer', symbol: '♋' },
  { slug: 'leo', name: 'Leo', symbol: '♌' },
  { slug: 'virgo', name: 'Virgo', symbol: '♍' },
  { slug: 'libra', name: 'Libra', symbol: '♎' },
  { slug: 'scorpio', name: 'Scorpio', symbol: '♏' },
  { slug: 'sagittarius', name: 'Sagittarius', symbol: '♐' },
  { slug: 'capricorn', name: 'Capricorn', symbol: '♑' },
  { slug: 'aquarius', name: 'Aquarius', symbol: '♒' },
  { slug: 'pisces', name: 'Pisces', symbol: '♓' },
];

function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: 'center' | 'left';
}) {
  return (
    <div className={align === 'center' ? 'mx-auto mb-8 max-w-2xl text-center md:mb-12' : 'mb-6 md:mb-8'}>
      <p className="eyebrow">
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> {eyebrow}
      </p>
      <h2 className="mt-2 font-headline text-[1.7rem] font-extrabold leading-tight tracking-tight md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-base text-muted-foreground md:text-lg">{subtitle}</p>}
    </div>
  );
}

export const dynamic = 'force-dynamic';

export default async function Home() {
  const topAstrologers = (await getAstrologers()).slice(0, 3);

  return (
    <div className="bg-background">
      <IntroVideo />
      <HeroCarousel />

      {/* Zodiac rail: one tap to today's horoscope. */}
      <section className="relative isolate overflow-hidden py-10 md:py-16">
        <div className="aurora" />
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-end justify-between gap-4">
            <SectionHeader align="left" eyebrow="Today's horoscope" title={<>Choose your <span className="text-gold">sign</span></>} />
            <Link href="/horoscope" className="mb-7 hidden shrink-0 items-center gap-1 text-sm font-bold text-[hsl(var(--gold-ink))] hover:underline md:inline-flex">
              All signs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="rail -mx-4 px-4 pb-1 [grid-auto-columns:5.5rem] md:mx-0 md:grid-flow-row md:grid-cols-6 md:px-0 lg:grid-cols-12">
            {zodiac.map((z, i) => (
              <Link
                key={z.slug}
                href={`/horoscope/${z.slug}`}
                className="glass press rise state-layer flex flex-col items-center gap-1 rounded-2xl px-2 py-3 text-center"
                style={{ '--rise-delay': `${i * 35}ms` } as React.CSSProperties}
              >
                <span
                  className="font-['Segoe_UI_Symbol','Noto_Sans_Symbols_2','Apple_Symbols',serif] text-3xl leading-none text-[hsl(var(--gold-ink))]"
                  aria-hidden="true"
                >
                  {z.symbol + '︎'}
                </span>
                <span className="text-[0.8rem] font-bold">{z.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-10 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            eyebrow="Services"
            title={<>Your complete portal to <span className="text-gold">cosmic discovery</span></>}
            subtitle="From live readings with expert astrologers to detailed birth charts: honest guidance for every turn of your journey."
          />
          <div className="grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-3">
            {topServices.map((service) => (
              <Link href={service.link} key={service.title} className="m3-card-link press block">
                <div className="m3-card flex h-full flex-col p-4 md:flex-row md:items-start md:gap-5 md:p-6">
                  <span className="icon-tile mb-3 h-11 w-11 shrink-0 md:mb-0 md:h-14 md:w-14">
                    <service.icon className="h-6 w-6 md:h-7 md:w-7" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[0.95rem] font-extrabold leading-snug md:text-lg">{service.title}</h3>
                    <p className="mt-1 line-clamp-3 text-[0.8rem] leading-relaxed text-muted-foreground md:text-sm">
                      {service.description}
                    </p>
                    <span className="mt-3 hidden items-center gap-1 text-sm font-bold text-[hsl(var(--gold-ink))] md:inline-flex">
                      Explore <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {topAstrologers.length > 0 && (
        <section className="bg-muted/50 py-10 md:py-20">
          <div className="container mx-auto px-4 md:px-6">
            <SectionHeader
              eyebrow="Expert guidance"
              title={<>Meet our <span className="text-gold">astrologers</span></>}
              subtitle="Verified Vedic astrologers, available for chat whenever you need clarity."
            />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
              {topAstrologers.map((astrologer) => (
                <AstrologerCard key={astrologer.id} astrologer={astrologer} />
              ))}
            </div>
            <div className="mt-8 text-center md:mt-12">
              <Link href="/astrologers">
                <Button size="lg">
                  View All Astrologers <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="py-10 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="night relative isolate overflow-hidden rounded-[28px]">
            <div className="aurora aurora-night" />
            <div className="stars" />
            <div className="grid items-center md:grid-cols-2">
              <div className="order-last p-6 md:order-first md:p-12">
                <p className="eyebrow !text-primary">Free Kundli</p>
                <h2 className="mt-2 font-headline text-[1.7rem] font-extrabold leading-tight md:text-4xl">
                  Unlock your destiny with a <span className="text-gold">free Kundli</span>
                </h2>
                <p className="mt-3 text-base text-white/75 md:text-lg">
                  Generate your Vedic birth chart and see the planetary influences on your personality, career and relationships: the strengths and the challenges.
                </p>
                <Link href="/tools/kundli" className="mt-6 inline-block">
                  <Button size="lg">
                    Generate My Free Kundli <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
              </div>
              <div className="relative h-52 md:h-full md:min-h-[380px]">
                <Image
                  src="/kun.webp"
                  alt="Vedic Kundli birth chart"
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover md:[mask-image:linear-gradient(to_left,black_70%,transparent)] [mask-image:linear-gradient(to_bottom,black_65%,transparent)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-muted/50 py-10 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeader
            eyebrow="Astro shop"
            title={<>Remedies for your <span className="text-gold">journey</span></>}
            subtitle="Authentic gemstones, rudraksha and yantras, chosen by purpose."
          />
          <div className="grid grid-cols-4 gap-2 md:gap-6">
            {homeCategories.map((category) => (
              <Link href={category.href} key={category.name} className="m3-card-link press block">
                <div className="m3-card flex h-full flex-col items-center justify-center gap-2 px-1 py-4 text-center md:py-8">
                  <span className="icon-tile h-11 w-11 md:h-14 md:w-14">
                    <category.icon className="h-6 w-6 md:h-7 md:w-7" aria-hidden="true" />
                  </span>
                  <p className="text-[0.75rem] font-bold md:text-base">{category.name}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center md:mt-12">
            <Link href="/astro-shop">
              <Button size="lg" variant="outline">
                Visit The Shop <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <TrustedBySection />

      <ReviewsSection />

      <section className="py-10 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="relative mx-auto aspect-video w-full max-w-5xl overflow-hidden rounded-[28px] shadow-2xl ring-1 ring-primary/25">
            <video src="/banner2.mp4" autoPlay muted loop playsInline className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="pb-12 md:pb-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="relative isolate overflow-hidden rounded-[28px] border px-6 py-10 text-center md:px-10 md:py-14">
            <div className="aurora" />
            <p className="eyebrow justify-center">Ready when you are</p>
            <h2 className="mt-2 font-headline text-[1.7rem] font-extrabold md:text-4xl">
              Ready to find your <span className="text-gold">path</span>?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-muted-foreground md:text-lg">
              Our astrologers are available 24/7 to give you clarity, including the hard truths. Your first 5 minutes are on us!
            </p>
            <Link href="/astrologers" className="mt-6 inline-block">
              <Button size="lg">Talk to an Astrologer Now</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
