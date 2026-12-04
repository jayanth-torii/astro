
'use client';

import * as React from 'react';
import Autoplay from 'embla-carousel-autoplay';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const banners = [
  {
    title: "Connect with Top Astrologers",
    description: "Get live guidance and answers to your life's burning questions. Our experts are here for you 24/7.",
    imageUrl: '/ni.png',
    hint: 'astrology reading',
    link: '/astrologers',
    linkText: 'Talk to Astrologer'
  },
  {
    title: 'Discover Your Path with Kundli',
    description: 'Generate your detailed Vedic birth chart to uncover insights about your personality, career, and future.',
    imageUrl: '/kun.webp',
    hint: 'zodiac chart',
    link: '/tools/kundli',
    linkText: 'Generate Kundli'
  },
  {
    title: 'Astro Shop for Cosmic Remedies',
    description: 'Find authentic gemstones, yantras, and rudraksha to enhance your energy and bring positivity.',
    imageUrl: '/p2.jpg',
    hint: 'spiritual crystals',
    link: '/astro-shop',
    linkText: 'Visit Shop'
  },
  {
    title: 'Check Your Zodiac Compatibility',
    description: 'Find out how well you match with your partner in love, friendship, and work with our detailed analysis.',
    imageUrl: '/p5.webp',
    hint: 'love relationship',
    link: '/tools/zodiac-compatibility',
    linkText: 'Check Compatibility'
  },
  {
    title: 'Your Daily Horoscope, Personalized',
    description: 'Start your day with insights from the stars, tailored specifically to your birth details.',
    imageUrl: '/dhor.png',
    hint: 'galaxy stars',
    link: '/tools/daily-horoscope',
    linkText: 'Get Horoscope'
  },
  {
    title: "Realistic Astrology Reading",
    description: "Get live guidance with ultra-realistic precision.",
    imageUrl: '/banner_reading_wide.png',
    hint: 'astrology reading',
    link: '/astrologers',
    linkText: 'Talk to Astrologer'
  },
  {
    title: 'Vedic Kundli Chart',
    description: 'A stunning cosmic map of your birth chart.',
    imageUrl: '/banner_kundli_wide.png',
    hint: 'zodiac chart',
    link: '/tools/kundli',
    linkText: 'Generate Kundli'
  },
  {
    title: 'Premium Cosmic Remedies',
    description: 'High-end authentic spiritual artifacts.',
    imageUrl: '/banner_shop_wide.png',
    hint: 'spiritual crystals',
    link: '/astro-shop',
    linkText: 'Visit Shop'
  },
  {
    title: 'Zodiac Stars Compatibility',
    description: 'Find out how well you match with your partner under the cosmic night sky.',
    imageUrl: '/banner_zodiac_wide.png',
    hint: 'love relationship',
    link: '/tools/zodiac-compatibility',
    linkText: 'Check Compatibility'
  },
  {
    title: 'Photorealistic Palm Reading',
    description: 'Read the glowing destiny lines of your palm.',
    imageUrl: '/banner_palm_wide.png',
    hint: 'galaxy stars',
    link: '/tools/palm-reading',
    linkText: 'Try AI Palm Reading'
  }
];

export function HeroCarousel() {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  );

  return (
    <div className="md:container md:mx-auto md:px-6 md:pt-6">
      <Carousel
        plugins={[plugin.current]}
        className="w-full group"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
        opts={{ loop: true }}
      >
        <CarouselContent>
          {banners.map((banner, index) => (
            <CarouselItem key={index}>
              <Card className="overflow-hidden rounded-none border-none shadow-none md:rounded-[28px] md:shadow-xl">
                <CardContent className="relative flex h-[340px] items-end p-0 md:h-[500px] md:items-center">
                  <Image
                    src={banner.imageUrl}
                    alt={banner.title}
                    fill
                    className="object-cover"
                    data-ai-hint={banner.hint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--night))] via-[hsl(var(--night))]/60 to-[hsl(var(--night))]/10 md:bg-gradient-to-r md:from-[hsl(var(--night))]/95 md:via-[hsl(var(--night))]/60 md:to-transparent" />
                  <div className="relative z-10 w-full p-6 pb-8 text-center text-white md:max-w-3xl md:py-14 md:pl-20 md:pr-14 md:text-left">
                    <h2 className="mb-3 font-headline text-[1.75rem] font-extrabold leading-tight tracking-tight animate-fadeIn md:mb-4 md:text-5xl" style={{ animationDelay: '0.2s' }}>{banner.title}</h2>
                    <p className="mx-auto mb-6 max-w-xl text-base text-white/85 animate-fadeIn md:mx-0 md:text-lg" style={{ animationDelay: '0.4s' }}>{banner.description}</p>
                    <Link href={banner.link}>
                      <Button size="lg" className="min-h-11 glow animate-fadeIn" style={{ animationDelay: '0.6s' }}>{banner.linkText}</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden h-11 w-11 border-none bg-white/20 text-white opacity-0 backdrop-blur transition-opacity hover:bg-white/40 hover:text-white group-hover:opacity-100 md:flex" />
        <CarouselNext className="hidden h-11 w-11 border-none bg-white/20 text-white opacity-0 backdrop-blur transition-opacity hover:bg-white/40 hover:text-white group-hover:opacity-100 md:flex" />
      </Carousel>
    </div>
  );
}
