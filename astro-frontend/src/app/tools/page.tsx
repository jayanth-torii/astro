

import {
  Cake,
  Heart,
  Sigma,
  Calculator,
  Sun,
  Moon,
  Users,
  Star,
  Sparkles,
  Swords,
  Scale,
  Gem,
  Orbit,
  Flame,
  Car,
  HeartHandshake,
  Smile,
  Hand,
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Link from 'next/link';
import type * as React from 'react';

const tools = [
  {
    title: 'Zodiac Horoscopes',
    description: 'Get daily, weekly, and monthly insights for all 12 zodiac signs.',
    link: '/horoscope',
    icon: Sparkles,
    status: 'live',
  },
  {
    title: 'Personal Daily Horoscope',
    description: 'Get your personalized daily insights based on your birth chart.',
    link: '/tools/daily-horoscope',
    icon: Star,
    status: 'live',
  },
  {
    title: 'Kundli Matching',
    description: 'Check marriage compatibility with Vedic Kundli Milan.',
    link: '/tools/kundli-matching',
    icon: HeartHandshake,
    status: 'live',
  },
  // Live
  {
    title: 'Age Calculator',
    description: 'Calculate your exact age in years, months, and days.',
    link: '/tools/age-calculator',
    icon: Cake,
    status: 'live',
  },
  {
    title: 'Lo Shu Grid',
    description: 'Create your numerological Lo Shu Grid.',
    link: '/tools/lo-shu-grid',
    icon: Calculator,
    status: 'live',
  },
  {
    title: 'Compatibility Calculators',
    description: 'Check your compatibility with Love, Friendship, and FLAMES calculators.',
    link: '/tools/love-compatibility',
    icon: Heart,
    status: 'live',
  },
  {
    title: 'Numerology Calculator',
    description: 'Find your Destiny, Name, and other lucky numbers.',
    link: '/tools/numerology-calculator',
    icon: Sigma,
    status: 'live',
  },
  {
    title: 'Sun Sign Calculator',
    description: 'Find your zodiac sign based on your date of birth.',
    link: '/tools/sun-sign-calculator',
    icon: Sun,
    status: 'live',
  },
   {
    title: 'Friendship Score',
    description: 'Calculate your friendship compatibility score.',
    link: '/tools/friendship-score',
    icon: Users,
    status: 'live',
  },
  {
    title: 'FLAMES Calculator',
    description: 'Play the classic FLAMES game to find your relationship status.',
    link: '/tools/flames-calculator',
    icon: Flame,
    status: 'live',
  },
  {
    title: 'Lucky Vehicle Number',
    description: 'Find a lucky registration number for your vehicle.',
    link: '/tools/lucky-vehicle-number',
    icon: Car,
    status: 'live',
  },
  {
    title: 'Ishta Devata Finder',
    description: 'Discover your Ishta Devata from your birth chart.',
    link: '/tools/ishta-devata-finder',
    icon: Sparkles,
    status: 'live',
  },
  {
    title: 'Moon Sign Calculator',
    description: 'Discover your Rashi or Moon sign from your birth details.',
    link: '/tools/moon-sign-calculator',
    icon: Moon,
    status: 'live',
  },
  {
    title: 'Nakshatra Finder',
    description: 'Find your birth star (Nakshatra) and its details.',
    link: '/tools/nakshatra-finder',
    icon: Star,
    status: 'live',
  },
  {
    title: 'Mangal Dosha Calculator',
    description: 'Check if you have Mangal Dosha in your Kundli.',
    link: '/tools/mangal-dosha-calculator',
    icon: Swords,
    status: 'live',
  },
  {
    title: 'Kundli / Birth Chart',
    description: 'Generate your detailed birth chart or Kundli.',
    link: '/tools/kundli',
    icon: Orbit,
    status: 'live',
  },
   {
    title: 'AI Face Reading',
    description: 'Discover your personality traits from a photo of your face.',
    link: '/tools/face-reading',
    icon: Smile,
    status: 'live',
  },
   {
    title: 'AI Palm Reading',
    description: 'Scan your palm to reveal the secrets hidden in your hand.',
    link: '/tools/palm-reading',
    icon: Hand,
    status: 'live',
  },
  {
    title: 'Atmakaraka & Darakaraka',
    description: 'Find your soul and spouse signifiers in your chart.',
    link: '/tools/karaka-finder',
    icon: Gem,
    status: 'live',
  },
  {
    title: 'Sade Sati Calculator',
    description: 'Check for Shani Sade Sati period in your life.',
    link: '/tools/sade-sati-calculator',
    icon: Scale,
    status: 'live',
  },
  // Placeholders
];

export default function ToolsPage() {
  return (
    <div>
      <header className="relative isolate overflow-hidden">
        <div className="aurora" />
        <div className="container mx-auto px-4 pb-6 pt-10 text-center md:px-6 md:pb-10 md:pt-16">
          <p className="eyebrow justify-center rise">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" /> Free calculators
          </p>
          <h1 className="rise mt-2 font-headline text-[2rem] font-extrabold leading-tight tracking-tight md:text-5xl" style={{ '--rise-delay': '60ms' } as React.CSSProperties}>
            Astrology &amp; <span className="text-gold">Numerology</span> Tools
          </h1>
          <p className="rise mx-auto mt-3 max-w-xl text-base text-muted-foreground md:text-lg" style={{ '--rise-delay': '120ms' } as React.CSSProperties}>
            Instant, honest insights: what works in your favour and what to watch out for.
          </p>
        </div>
      </header>
      <div className="container mx-auto px-4 pb-12 md:px-6 md:pb-20">
        <div className="grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-3">
          {tools.map((tool) => {
            const isSoon = tool.status === 'soon';
            const card = (
              <div
                className={`m3-card flex h-full flex-col p-4 md:flex-row md:items-start md:gap-4 md:p-6 ${
                  isSoon ? 'cursor-not-allowed opacity-60' : ''
                }`}
              >
                <span className="icon-tile mb-3 h-11 w-11 shrink-0 md:mb-0 md:h-12 md:w-12">
                  <tool.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-[0.95rem] font-extrabold leading-snug md:text-lg">{tool.title}</h2>
                  {isSoon && (
                    <span className="mt-1 inline-block rounded-full bg-primary/20 px-2 py-0.5 text-xs font-semibold">
                      Coming Soon
                    </span>
                  )}
                  <p className="mt-1 line-clamp-3 text-[0.8rem] leading-relaxed text-muted-foreground md:text-sm">
                    {tool.description}
                  </p>
                </div>
              </div>
            );
            return isSoon ? (
              <div key={tool.title}>{card}</div>
            ) : (
              <Link href={tool.link} key={tool.title} className="m3-card-link press block">
                {card}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
